// Ep. 26 — PARTE 6: item 4, "A de João 3:16". O post-it do gancho volta; a ovelha arranca e aparece NÃO PEREÇA; Jesus com as chaves.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { JESUS2, MARIA2, PELE } from "../../estilo/v2/pessoa2";
import { Ceu2, Flores2, Morro2, Nuvem2, Passaros2, Sol2, Tufos } from "../../estilo/v2/cenario2";
import { Brilhos, camEntre, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { Globo } from "../14-trombetas-nao-sao-o-fim/elenco";
import { Cruz20 } from "../20-maldicao-de-familia/elenco_final";
import { Camiseta } from "../22-oferta-que-deus-recusa/elenco2";
import { TextoDestaque } from "../23-e-pecado-ou-nao/quiz";
import { FONTE } from "../../estilo/tintaPapel";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, V, w } from "./comum";
import { Borboleta, Corrente20, Diabo26, Folha26, FundoRaios, Placa, Ref26, Vo } from "./kit26";
import { BracoColo, Bordado, CanecaG, ChaveMole, Escadinha, Estradas, Manjedoura, Molho, Parque, PostIt, Traseira } from "./elenco6";

const s_ = Math.sin;
const M = {
  que: w("I4", "que"), esc: w("I4", "escondida"), joao: w("I4", "João"), dez: w("I4", "dezesseis"),
  voce: w("I4b", "Você"), falou: w("I4b", "falou"), mil: w("I4b", "mil"), vezes: w("I4b", "vezes"), deus: w("I4b", "Deus"), mundo: w("I4b", "mundo"), deu: w("I4b", "deu"), filho: w("I4b", "Filho"), pra: w("I4b", "pra"), cre: w("I4b", "crê"), nao: w("I4b", "não"), pereca: w("I4b", "pereça"),
  nao2: w("I4c", "Não"), vers: w("I4c", "versículo"), eh: w("I4c", "é"), tir: w("I4c", "tirando"), desse: w("I4c", "desse"), cam: w("I4c", "caminho"),
  e: w("I4d", "E"), chave: w("I4d", "chave"), apo: w("I4d", "Apocalipse"), jesus: w("I4d", "Jesus"), eu: w("I4d", "eu"), chaves: w("I4d", "chaves"), morte: w("I4d", "morte"),
};
const HIT = D(M.nao - 0.03);
const C = {
  p2: D(M.joao - 0.08), m1: D(M.voce - 0.1), m2: D(M.falou + 0.1), m3: D(M.mil - 0.06), m4: D(M.vezes + 0.28), mundo: D(M.deus - 0.06), manj: D(M.deu - 0.08), cruz: D(M.filho - 0.02), cre: D(M.pra - 0.06),
  golpe: D(M.nao - 0.14), close: D(M.nao2 - 0.04), vias: D(M.vers - 0.24), salva: D(M.eh - 0.08), diabo: D(M.e - 0.08), jesus: D(M.jesus - 0.08), chaves: D(M.eu - 0.08),
};

/** a mesma folha do gancho (João 3:16), com o 3º pedaço livre pro post-it */
const FX = 1340, FY = 546, PY = 808;
const Folha316 = () => <g transform={`translate(${FX} ${FY})`}><Folha26 titulo="JOÃO 3:16" linhas={[{ txt: "DEUS AMOU O MUNDO DE TAL", tam: 74 }, { txt: "MANEIRA QUE DEU O SEU FILHO...", tam: 63 }, { txt: " ", tam: 90 }]} h={850} w={1000} rot={0.8} /></g>;
const FundoFolha: React.FC<{ a: number }> = ({ a }) => <><FundoRaios a={a} cx={FX} cy={540} cor="#dcebe4" cor2="#bfe0d6" /><ellipse cx={FX} cy={560} rx={840} ry={600} fill="#fff1b8" opacity={0.75} filter="url(#bri2)" /></>;
const OX = 640, OY = 900, OS = 2.4;

// ---------------------------------------------------------------- 1 — a ovelha sobe a escadinha e pega a ponta do post-it
const cena1 = (a: number) => {
  const sobe = Easing.out(Easing.back(1.1))(k01(a, INI.i4 + 0.15, M.que + 0.15)), pega = suave(a, M.que + 0.1, M.esc + 0.2), y = lerp(1330, OY, sobe);
  return <V>
    <FundoFolha a={a} /><Folha316 />
    <g transform={`translate(${FX + 10} ${PY}) rotate(${-2 + 1.2 * s_(a * 4) - 1.5 * pulso(a, [M.esc + 0.2], 5)}) scale(${1 + 0.05 * pulso(a, [M.esc + 0.2], 5)})`}><PostIt canto={0.15 * pega} /></g>
    <Escadinha x={OX} y={OY} />
    <g filter="url(#t2)"><Ov id="p6a" a={a} k={2} x={OX} y={y - 10 * Math.abs(s_(a * 13)) * (1 - sobe)} s={OS} expr={a > M.esc ? "surpresa" : "feliz"} vira={0.55} olho={[18, 2]} incl={3 + 2 * s_(a * 2.4)} passo={(1 - sobe) * s_(a * 13)} maoE={[-74, -80]} maoD={[lerp(70, 158, pega), lerp(-62, -36, pega)]} /></g>
    <Brilhos a={a} pts={[[1010, 690, 30], [1760, 730, 38], [1800, 180, 28]]} />
  </V>;
};
// ---------------------------------------------------------------- 2 — close: ela olha pra você e levanta só o cantinho
const cena2 = (a: number) => {
  const olha = suave(a, C.p2 + 0.1, C.p2 + 0.4), lev = suave(a, M.dez - 0.35, M.dez + 0.3) - 0.45 * suave(a, M.dez + 0.6, M.dez + 0.95), tr = 3 * s_(a * 30) * lev;
  return <V>
    <rect x={-200} y={-200} width={2400} height={1500} fill="#fbf1d6" />
    <ellipse cx={1250} cy={640} rx={820} ry={520} fill="#fff1b8" opacity={0.85} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <path d="M50 46 L1872 38 L1884 1046 L40 1056 Z" fill="none" stroke="#dcaa48" strokeWidth={8} />
      {[150, 250, 350, 1010].map((y, i) => <path key={y} d={`M${i < 3 ? 1000 : 1060} ${y} q180 -10 340 0 t${i % 2 ? 330 : 430} 0`} fill="none" stroke="#b9a57f" strokeWidth={12} strokeLinecap="round" opacity={0.5} />)}
    </g>
    <g transform={`translate(${1270 + tr} 640) rotate(${-3 - 2 * lev}) scale(1.6)`}><PostIt canto={lev} /></g>
    <g filter="url(#t2)"><Ov id="p6b" a={a} k={3} x={430} y={1340} s={3.5} expr="feliz" vira={lerp(0.55, 0.05, olha)} olho={[lerp(16, 0, olha), 0]} incl={lerp(4, -5, olha) + s_(a * 2.6)} maoE={[-70, -66]} maoD={[(745 - 430 + tr) / 3.5, (790 - 90 * lev - 1340) / 3.5]} /></g>
    <Brilhos a={a} pts={[[1800, 400, 36], [880, 300, 30], [1500, 900, 26]]} />
  </V>;
};
// ---------------------------------------------------------------- 3 a 6 — "mil vezes": camiseta, caneca, carro, parede da vó
const m1 = (a: number) => <V>
  <Parque id="p6m1" />
  <g filter="url(#t2)"><Ov id="p6m1o" a={a} k={1} x={1040} y={1070} s={3.35} expr="ri" incl={4 * s_(a * 9)} maoE={[-100, -74]} maoD={[104, -150]} objPeito={<g><Camiseta cor="#fbd064" /><text y={-68} fontFamily={FONTE.titulo} fontSize={30} fill="#c8392b" textAnchor="middle">JOÃO 3:16</text></g>} /></g>
</V>;
const m2 = (a: number) => <V>
  <rect x={-200} y={-200} width={2400} height={1500} fill="#f6dba0" />
  {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 180 - 60} y={-60} width={80} height={900} fill="#fbeac2" />)}
  <path d="M-100 830 L2100 820 L2100 1300 L-100 1300 Z" fill="#c98a4e" stroke="#3b2416" strokeWidth={6} />
  <g transform={`translate(930 ${920 - 30 * pulso(a, [C.m2], 9)}) scale(1.28)`}><CanecaG a={a} /></g>
</V>;
const m3 = (a: number) => <V>
  <Parque id="p6m3" />
  <path d="M-200 890 L2200 870 L2200 1300 L-200 1300 Z" fill="#c6bcae" stroke="#3b2416" strokeWidth={6} />
  {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${((i * 520 - a * 900) % 2600 + 2600) % 2600 - 300} 1000 l200 -4`} stroke="#fffaf0" strokeWidth={18} strokeLinecap="round" />)}
  <g transform="translate(960 960) scale(1.12)"><Traseira a={a} /></g>
</V>;
const m4 = (a: number) => <V>
  <rect x={-200} y={-200} width={2400} height={1500} fill="#cfe3d6" />
  {Array.from({ length: 40 }, (_, i) => <g key={i} transform={`translate(${(i % 8) * 270 + ((i / 8) | 0) % 2 * 135} ${((i / 8) | 0) * 220 + 60})`}><circle r={14} fill="#e8a39a" /><circle r={5} fill="#f6d27a" /></g>)}
  <path d="M-200 900 L2200 900 L2200 1300 L-200 1300 Z" fill="#e2b578" stroke="#3b2416" strokeWidth={6} />
  <g transform={`translate(1220 500) rotate(${2.5 * s_(a * 5) * Math.exp(-(a - C.m4) * 2)}) scale(${salta(a, C.m4 - 0.08, 0.3, 1.3)})`}><Bordado /></g>
  <g filter="url(#t2)"><Vo id="p6vo" a={a} x={430} y={1220} s={2.6} vira={0.45} incl={4 + 3 * s_(a * 2.4)} maoD={[112, -220]} maoE={[-58, -120]} /></g>
</V>;
// ---------------------------------------------------------------- 7 — "Deus amou o mundo": o mundo abraçado pela luz, gente de todo povo
const POVO = [
  { x: 180, s: 1.6, tunica: "#d8604a", pele: PELE.escura, cabeloTipo: "cacheado" as const, cabelo: "#241713" },
  { x: 420, s: 1.75, tunica: "#7fa3c4", pele: PELE.clara, mulher: true, cabeloTipo: "longo" as const, cabelo: "#e6b85a" },
  { x: 660, s: 1.45, tunica: "#8fb36a", pele: PELE.morena, cabeloTipo: "curto" as const, cabelo: "#241713", barba: "curta" as const },
  { x: 1270, s: 1.45, tunica: "#f0a868", pele: PELE.media, mulher: true, cabeca: "veu" as const, cabecaCor: "#b5d08d" },
  { x: 1500, s: 1.75, tunica: "#9d82b5", pele: PELE.escura, mulher: true, cabeca: "turbante" as const, cabecaCor: "#f7d24a" },
  { x: 1745, s: 1.6, tunica: "#8fc0a9", pele: PELE.clara, cabeloTipo: "curto" as const, cabelo: "#f3efe8", barba: "cheia" as const, barbaCor: "#f3efe8" },
];
const cena7 = (a: number) => {
  const ab = Easing.out(Easing.cubic)(k01(a, C.mundo, M.mundo + 0.35)), gy = 440;
  return <V>
    <FundoRaios a={a} cx={960} cy={gy} />
    <ellipse cx={960} cy={gy} rx={560} ry={500} fill="#ffe08a" opacity={0.9} filter="url(#bri2)" />
    <path d="M-200 900 Q960 780 2120 900 L2120 1300 L-200 1300 Z" fill="#a9c77f" stroke="#3b2416" strokeWidth={5} />
    <g transform={`translate(960 ${gy + 8 * s_(a * 2)}) scale(${1 + 0.05 * pulso(a, [M.mundo], 3)})`} filter="url(#t2)"><Globo r={300} id="p6gl" rot={lerp(-60, 30, k01(a, C.mundo, C.manj))} /></g>
    {[-1, 1].map((l) => { const d = `M${960 + l * 60} ${gy - 370} C${960 + l * 500} ${gy - 360} ${960 + l * 500} ${gy + 290} ${960 + l * 30} ${gy + 335}`; return <g key={l} fill="none" strokeLinecap="round" opacity={ab} transform={`translate(${l * 260 * (1 - ab)} 0)`}><path d={d} stroke="#3b2416" strokeWidth={62} /><path d={d} stroke="#fbd064" strokeWidth={52} /><path d={d} stroke="#fff6c8" strokeWidth={18} /></g>; })}
    <g filter="url(#t2)">{POVO.map(({ x, s, ...p }, i) => <Ps key={x} id={`p6pv${i}`} a={a} k={i} x={x} y={1110 - 14 * Math.abs(s_(a * 3 + i))} s={s} {...p} expr="sorri" vira={x < 960 ? 0.6 : -0.6} maoE={[-84, -170]} maoD={[84, -170]} />)}
      <Ov id="p6gov" a={a} k={2} x={960} y={1160} s={1.75} expr="feliz" olho={[0, -18]} maoE={[-90, -150]} maoD={[90, -150]} /></g>
    <Brilhos a={a} pts={[[560, 330, 30], [1400, 300, 34], [1180, 90, 24]]} />
  </V>;
};
// ---------------------------------------------------------------- 8 — "deu o seu Filho": manjedoura ao amanhecer
const cena8 = (a: number) => <V>
  <Ceu2 tipo="aurora" id="p6mj" />
  <circle cx={1180} cy={700} r={420} fill="#fff1b8" opacity={0.9} filter="url(#bri2)" /><Sol2 x={1640} y={560} r={90} />
  <Morro2 id="p6mja" longe d="M-200 720 Q460 600 1040 700 T2200 660 L2200 1300 L-200 1300 Z" cor="#d9c9a0" />
  <g filter="url(#t2)" stroke="#3b2416" strokeWidth={6} strokeLinejoin="round"><path d="M-100 -60 L2020 -60 L2020 90 L960 30 L-100 90 Z" fill="#a86b3c" /><path d="M60 40 L130 36 L150 1100 L70 1100 Z M1790 36 L1860 40 L1850 1100 L1770 1100 Z" fill="#c98a4e" /></g>
  <path d="M-200 920 Q900 860 2200 920 L2200 1300 L-200 1300 Z" fill="#e2c27e" stroke="#3b2416" strokeWidth={5} />
  <Tufos pts={[[300, 990], [560, 1040], [1600, 990], [1750, 1050]]} cor="#b98448" />
  <g filter="url(#t2)"><Ps id="p6mar" a={a} k={1} x={520} y={1190} s={2.6} {...MARIA2} expr="sorri" vira={0.6} incl={8 + 1.5 * s_(a * 2)} maoE={[-16, -170]} maoD={[22, -182]} /></g>
  <g transform="translate(1230 970) scale(1.3)"><Manjedoura a={a} /></g>
  <Brilhos a={a} pts={[[1000, 300, 34], [1500, 380, 28], [850, 560, 22]]} />
</V>;
// ---------------------------------------------------------------- 9 — a cruz VAZIA num monte claro, com flores
const cena9 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={420} cor="#fdf0c4" cor2="#f9dc9a" />
  <circle cx={960} cy={380} r={460} fill="#fffaf0" opacity={0.85} filter="url(#bri2)" />
  <Nuvem2 x={360 + a % 10 * 4} y={340} s={1.2} /><Nuvem2 x={1590} y={240} s={1} />
  <Morro2 id="p6cza" longe d="M-200 800 Q360 640 900 780 T2200 720 L2200 1300 L-200 1300 Z" cor="#cfe0b0" />
  <Morro2 id="p6czb" d="M100 1300 Q520 790 960 780 Q1400 790 1820 1300 Z" cor="#a9c77f" />
  <g transform="translate(960 830)"><Cruz20 h={720} brilho={0.7} a={a} /></g>
  <g filter="url(#t2)">{[-300, -220, -130, -60, 70, 150, 240, 330].map((x, i) => <g key={x} transform={`translate(${960 + x} ${835 + Math.abs(x) * 0.28 + (i % 2) * 26}) rotate(${6 * s_(a * 2.6 + i)})`}><path d="M0 0 L0 -46" stroke="#5f7f46" strokeWidth={6} />{[0, 72, 144, 216, 288].map((g) => <circle key={g} cx={14 * Math.cos((g * Math.PI) / 180)} cy={-52 + 14 * Math.sin((g * Math.PI) / 180)} r={11} fill={["#e2705a", "#fffaf0", "#f7d24a", "#c995c4"][i % 4]} stroke="#3b2416" strokeWidth={3} />)}<circle cy={-52} r={8} fill="#f6b23c" stroke="#3b2416" strokeWidth={2.4} /></g>)}</g>
  <Passaros2 pts={[[520 + (a - C.cruz) * 60, 420, 1.4], [600 + (a - C.cruz) * 60, 370, 1], [1420 + (a - C.cruz) * 40, 470, 1.2]]} />
</V>;
// ---------------------------------------------------------------- 10 — "todo aquele que nele crê": dão o passo até Jesus
const CRENTES = [
  { x: 190, s: 2.0, tunica: "#7fa3c4", pele: PELE.escura, cabeloTipo: "curto" as const, cabelo: "#241713", barba: "curta" as const },
  { x: 430, s: 2.15, tunica: "#9d82b5", pele: PELE.clara, mulher: true, cabeloTipo: "longo" as const, cabelo: "#8a4f28" },
  { x: 660, s: 1.9, tunica: "#8fb36a", pele: PELE.morena, mulher: true, cabeca: "veu" as const, cabecaCor: "#f6d27a" },
];
const cena10 = (a: number) => {
  const k = suave(a, C.cre, M.cre + 0.5), andando = k > 0 && k < 1 ? 1 : 0;
  return <V>
    <Parque id="p6cr" />
    <ellipse cx={1560} cy={560} rx={620} ry={560} fill="#fff1b8" opacity={0.9} filter="url(#bri2)" />
    <path d="M-200 1090 C500 1010 900 960 1500 930 L1700 960 C1100 1030 700 1150 500 1300 L-200 1300 Z" fill="#fbe6ae" stroke="#3b2416" strokeWidth={5} />
    <g filter="url(#t2)">
      {CRENTES.map(({ x, s, ...p }, i) => <Ps key={x} id={`p6cn${i}`} a={a} k={i} x={x + 150 * k} y={1100 - 16 * Math.abs(s_(a * 9 + i * 1.4)) * andando} s={s} {...p} expr="sorri" vira={0.65} maoE={[-60, -128]} maoD={[lerp(66, 112, k), lerp(-128, -224, k)]} />)}
      <Ov id="p6cro" a={a} k={2} x={lerp(760, 1030, k)} y={1150 - 20 * Math.abs(s_(a * 9)) * andando} s={2.35} expr="feliz" vira={0.6} olho={[16, -10]} passo={andando * s_(a * 9)} maoE={[-50, -100]} maoD={[110, -168]} />
      <Ps id="p6crj" a={a} k={5} x={1520} y={1160} s={2.65} {...JESUS2} expr="sorri" vira={-0.45} incl={-4} maoE={[-112, -200]} maoD={[108, -200]} />
    </g>
    <Brilhos a={a} pts={[[1180, 320, 28], [1840, 280, 34], [1000, 180, 22]]} />
  </V>;
};
// ---------------------------------------------------------------- 11 — GOLPE: ela arranca o post-it: NÃO PEREÇA
const golpe = (a: number) => {
  const prep = suave(a, C.golpe, HIT), r = Easing.out(Easing.cubic)(k01(a, HIT, HIT + 0.3)), m = suave(a, M.pereca - 0.06, M.pereca + 0.34), pop = salta(a, HIT, 0.3, 2.4), [sx, sy] = amassa(a, [HIT + 0.04], 0.14, 0.4);
  // mão: segura a ponta (158,-36) → puxa (92,-22)
  const hx = lerp(158 + 6 * prep, 86, r), hy = lerp(-36, -30, r), mx = OX + hx * OS, my = OY + hy * OS;
  const px = lerp(FX + 10 + 14 * prep, mx - 20, r), py = lerp(PY, my + 120, r) - 200 * s_(Math.PI * r);
  return <V>
    <FundoFolha a={a} />
    {a >= HIT && <g transform={`translate(${FX} ${PY})`}><ellipse rx={900} ry={520} fill="#fff1b8" opacity={0.9 * k01(a, HIT, HIT + 0.2)} filter="url(#bri2)" />{Array.from({ length: 18 }, (_, i) => <path key={i} transform={`rotate(${i * 20 + (a - HIT) * 12})`} d="M300 -12 L1300 -70 L1300 70 L300 12 Z" fill="#ffdf7a" opacity={0.5 * k01(a, HIT, HIT + 0.2)} />)}</g>}
    <Folha316 />
    {a >= HIT && <g transform={`translate(${FX + 8} ${PY}) scale(${0.55 + 0.45 * pop + 0.07 * pulso(a, [M.pereca], 4)}) rotate(-2)`} filter="url(#t2)">
      {m > 0 && <path d={`M-455 0 L${-455 + 910 * m} -8`} stroke="#f7d24a" strokeWidth={196} opacity={0.82} />}
      <TextoDestaque txt="*NÃO PEREÇA*" x={0} y={64} tam={184} />
    </g>}
    <g transform={`translate(${px} ${py}) rotate(${lerp(-2 - 2 * prep, -34, r) + 3 * s_(a * 9) * r}) scale(${lerp(1, 0.42, r)})`}><PostIt canto={0.15 + 0.6 * prep} /></g>
    <Escadinha x={OX} y={OY} />
    <g filter="url(#t2)"><Ov id="p6g" a={a} k={2} x={OX - 8 * prep * (1 - r)} y={OY} s={OS} ss={[sx, sy]} expr={a < HIT ? "firme" : "surpresa"} vira={lerp(0.55, a > M.pereca + 0.35 ? 0 : 0.6, r)} olho={[a > M.pereca + 0.35 ? 0 : 18, 2]} orelha={0.25 * pulso(a, [HIT], 3)} maoE={[-86, lerp(-70, -150, r)]} maoD={[hx, hy]} /></g>
    {a >= HIT && <g>{Array.from({ length: 16 }, (_, i) => { const t = a - HIT, g = (i / 16) * Math.PI * 2, v = 560 + (i % 4) * 130, x = FX + Math.cos(g) * (480 + v * t), y = PY + Math.sin(g) * (170 + v * 0.6 * t) + 520 * t * t; return <path key={i} d="M-18 -12 L20 -6 L-4 20 Z" transform={`translate(${x} ${y}) rotate(${t * 500 + i * 40})`} fill={i % 3 ? "#f7d24a" : "#fffaf0"} stroke="#3b2416" strokeWidth={3} opacity={1 - k01(t, 0.6, 1.0)} />; })}</g>}
    {a >= HIT && <Impacto a={a} de={HIT} x={FX} y={PY} r={560} n={16} />}
    <Brilhos a={a} pts={a >= HIT ? [[900, 660, 44], [1790, 690, 52], [1760, 960, 34], [950, 990, 30], [1820, 200, 36]] : []} />
  </V>;
};
// ---------------------------------------------------------------- 12 — a ficha cai: mão na boca
const close = (a: number) => {
  const cai = k01(a, C.close + 0.08, C.close + 0.45), quica = a > C.close + 0.45 ? Math.abs(s_((a - C.close - 0.45) * 11)) * 60 * Math.exp(-(a - C.close - 0.45) * 5) : 0, bate = C.close + 0.45, [sx, sy] = amassa(a, [bate], 0.08, 0.35);
  return <V>
    <FundoRaios a={a} cx={960} cy={620} cor="#fdf0c4" cor2="#f9dc9a" /><circle cx={960} cy={600} r={520} fill="#fffaf0" opacity={0.8} filter="url(#bri2)" />
    <g filter="url(#t2)"><Ov id="p6c" a={a} k={4} x={960} y={1500} s={4.6} ss={[sx, sy]} expr="surpresa" olho={a < bate ? [0, -22] : [0, 0]} lagrima={k01(a, bate + 0.3, bate + 1)} orelha={0.35} incl={-3 + 1.5 * s_(a * 2)} maoD={[8, -154]} maoE={[-52, -92]} /></g>
    <g transform={`translate(${960 + 150 * k01(a, bate, bate + 0.6)} ${lerp(-120, 150, cai * cai) - quica}) scale(${Math.abs(Math.cos(a * 9)) * 0.55 + 0.45} 1)`} filter="url(#t2)"><circle r={66} fill="#f2c94c" stroke="#3b2416" strokeWidth={7} /><circle r={44} fill="none" stroke="#d9a02e" strokeWidth={9} /><path d="M-22 -26 q14 -14 34 -10" fill="none" stroke="#fff3c0" strokeWidth={10} strokeLinecap="round" /></g>
    {a >= bate && <Impacto a={a} de={bate} x={960} y={170} r={110} n={10} />}
  </V>;
};
// ---------------------------------------------------------------- 13 — distraída, ela vai pela estrada do barranco
const vias = (a: number) => {
  const k = k01(a, C.vias, C.salva), x = lerp(1010, 610, k), y = lerp(1060, 850, k), s = lerp(2.5, 2.0, k);
  return <V>
    <Estradas a={a} id="p6v" />
    <g transform={`translate(${x - 270 + 30 * s_(a * 5)} ${y - 470 + 36 * s_(a * 7)}) rotate(${-14 + 10 * s_(a * 4)})`} filter="url(#t2)"><Borboleta a={a} k={1} s={1.5} /></g>
    <g filter="url(#t2)"><Ov id="p6vo2" a={a} k={2} x={x} y={y - 22 * Math.abs(s_(a * 8))} s={s} expr="ri" vira={-0.65} olho={[-18, -16]} incl={-7 + 4 * s_(a * 4)} passo={s_(a * 8)} rot={3 * s_(a * 8)} maoE={[-116, -176]} maoD={[60, -70]} /></g>
  </V>;
};
// ---------------------------------------------------------------- 14 — Jesus vem, pega no colo e leva pro caminho iluminado
const salva = (a: number) => {
  const vem = Easing.out(Easing.cubic)(k01(a, C.salva, M.tir - 0.06)), colo = suave(a, M.tir - 0.06, M.tir + 0.3), leva = suave(a, M.tir + 0.26, M.desse + 0.45);
  const jx = lerp(lerp(2150, 900, vem), 1400, leva), jy = 1110 - 18 * Math.abs(s_(a * 8)) * ((vem < 1 ? 1 : 0) + (leva > 0 && leva < 1 ? 1 : 0)), js = 2.75;
  const ox = lerp(590, jx - 78 * js, colo), oy = lerp(1000, jy - 104 * js, colo) - 130 * s_(Math.PI * colo), os = lerp(2.2, 0.6 * js, colo), noColo = colo > 0.55;
  return <V>
    <Estradas a={a} id="p6s" />
    <ellipse cx={jx} cy={650} rx={420} ry={520} fill="#fff1b8" opacity={0.55 + 0.4 * leva} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ps id="p6sj" a={a} k={3} x={jx} y={jy} s={js} {...JESUS2} expr="sorri" vira={noColo ? -0.15 : -0.6} incl={noColo ? -6 : -3} maoE={noColo ? [-40, -140] : [-108, -176]} maoD={noColo ? [40, -140] : [70, -140]} />
      <Ov id="p6so" a={a} k={2} x={ox} y={oy} s={os} rot={lerp(0, 58, colo)} expr={colo < 0.1 ? (vem > 0.7 ? "surpresa" : "feliz") : "doce"} vira={colo < 0.1 ? (vem > 0.6 ? 0.6 : -0.6) : 0.25} incl={lerp(0, 9, colo)} maoE={colo < 0.1 ? [-70, -70] : [-34, -112]} maoD={colo < 0.1 ? [70, -70] : [46, -176]} />
      {noColo && <g transform={`translate(${jx} ${jy}) scale(${js})`}><BracoColo l={-1} pele={PELE.media} /><BracoColo l={1} pele={PELE.media} /></g>}
    </g>
    {a > M.tir + 0.3 && <Brilhos a={a} pts={[[jx - 260, 480, 34], [jx + 280, 380, 40], [jx + 230, 740, 26]]} />}
    <Placa x={615} y={430} w={930} rot={-2} linhas={[["ELE TE TIRA", 112], ["*DESSE CAMINHO*", 116]]} s={salta(a, M.desse - 0.04, 0.26)} />
  </V>;
};
// ---------------------------------------------------------------- 15 — a chave de papelão do diabinho dobra
const diabo = (a: number) => {
  const bate = M.apo + 0.05, empurra = suave(a, C.diabo + 0.2, bate), d = a < bate ? 6 * empurra * s_(a * 22) : 86 * Easing.out(Easing.back(2.6))(k01(a, bate, bate + 0.28)), ca = a >= bate;
  const X = 800, Y = 1010, S = 2.7, kx = X + 410 - 16 * empurra * (ca ? 0 : 1), ky = Y - 70 * S;
  return <V>
    <Parque id="p6d" />
    <g filter="url(#t2)">
      <path d="M1700 560 L1750 556 L1756 1000 L1706 1002 Z" fill="#a86b3c" stroke="#3b2416" strokeWidth={6} />
      <Corrente20 a={a} cor="#c3ced3" corS="#8fa0a6" elo={52} pts={[[X + 160, Y - 60], [1220, 1010], [1460, 960], [1728, 790]]} />
      <Diabo26 x={X} y={Y} s={S} preso expr={ca ? (a > bate + 0.5 ? "medo" : "susto") : "esforco"} fase={a * 4} olho={ca ? [8, 4] : [7, 8]} rot={ca ? 0 : 3 * s_(a * 18) * empurra} maoE={[-112, -60]} maoD={[(kx - X) / S, (ky - Y) / S]} garraD suor />
    </g>
    <g transform={`translate(${kx} ${ky}) rotate(90) scale(1.35)`}><ChaveMole dobra={-d * 0.72} /></g>
    {ca && <Impacto a={a} de={bate} x={X + 90} y={ky} r={150} n={10} />}
    <Ref26 x={1400} y={300} txt="AP 1:18" s={salta(a, M.apo, 0.25)} />
  </V>;
};
// ---------------------------------------------------------------- 16 — Jesus levanta o molho; a chave de ouro
const Gloria: React.FC<{ a: number; x: number; y: number }> = ({ a, x, y }) => <>
  <FundoRaios a={a} cx={x} cy={y} cor="#fdf0c4" cor2="#f9d98e" />
  <circle cx={x} cy={y} r={520} fill="#fffaf0" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)">{[[130, 990, 1.5], [430, 1060, 1.2], [1180, 1080, 1.3], [1830, 1000, 1.5]].map(([cx, cy, s]) => <Nuvem2 key={cx} x={cx} y={cy} s={s} />)}</g>
</>;
const jesusAp = (a: number) => {
  const sobe = Easing.out(Easing.back(1.5))(k01(a, M.jesus, M.jesus + 0.55)), hx = lerp(70, 118, sobe), hy = lerp(-140, -300, sobe), x = 1270, y = 1150, s = 2.7;
  return <V>
    <Gloria a={a} x={x} y={500} />
    <Morro2 id="p6ja" d="M-200 980 Q700 880 1300 960 T2200 930 L2200 1300 L-200 1300 Z" cor="#cfe0b0" />
    <ellipse cx={x + (hx + 9) * s} cy={y + hy * s + 190} rx={300} ry={300} fill="#fff1b8" opacity={0.9 * Math.min(1, sobe)} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ov id="p6jo" a={a} k={2} x={440} y={1070} s={2.3} expr="surpresa" vira={0.6} olho={[18, -14]} incl={4 + 1.5 * s_(a * 2)} maoE={[-30, -104]} maoD={[20, -104]} />
      <Ps id="p6jj" a={a} k={4} x={x} y={y} s={s} {...JESUS2} expr="sorri" vira={-0.3} maoE={[-66, -130]} maoD={[hx, hy]} />
    </g>
    <g transform={`translate(${x + (hx + 9) * s} ${y + hy * s})`}><Molho a={a} s={0.95} /></g>
    <Flores2 pts={[[160, 1040], [760, 1020], [1760, 1050]]} />
    <Brilhos a={a} pts={[[800, 260, 36], [1840, 640, 42], [640, 540, 24]]} />
  </V>;
};
const chaves = (a: number) => {
  const x = 1340, y = 1330, s = 3.15, g = salta(a, M.chaves - 0.05, 0.4, 2), pl = pulso(a, [M.chaves, M.morte], 4);
  return <V>
    <Gloria a={a} x={x} y={560} />
    <g transform={`translate(${x + 126 * s} ${y - 300 * s})`}>{Array.from({ length: 14 }, (_, i) => <path key={i} transform={`translate(0 220) rotate(${i * 25.7 + a * 16})`} d="M140 -8 L460 -36 L460 36 L140 8 Z" fill="#ffdf7a" opacity={0.6 * Math.min(1, g)} />)}</g>
    <circle cx={x + 126 * s} cy={y - 300 * s + 220} r={330 + 40 * pl} fill="#fff1b8" opacity={0.9} filter="url(#bri2)" />
    <g filter="url(#t2)"><Ps id="p6kj" a={a} k={4} x={x} y={y} s={s} {...JESUS2} expr={a < M.morte + 0.5 ? "fala" : "sorri"} boca={boca(a, "I4d")} vira={-0.3} incl={-3} maoE={[-66, -130]} maoD={[117, -300]} /></g>
    <g transform={`translate(${x + 126 * s} ${y - 300 * s}) rotate(${4 * s_(a * 2.2)})`}><Molho a={a} s={1.08 + 0.07 * pl} /></g>
    <Placa x={545} y={500} w={880} rot={-2} linhas={[["EU TENHO", 140], ["*AS CHAVES*", 160]]} s={salta(a, M.eu - 0.02, 0.26) * (1 + 0.05 * pulso(a, [M.chaves], 5))} />
    <Ref26 x={545} y={790} txt="AP 1:18" s={salta(a, M.chaves + 0.3, 0.25)} />
    <Brilhos a={a} pts={[[x + 126 * s - 190, 520, 46], [x + 126 * s + 150, 700, 36], [1040, 180, 40], [140, 280, 26], [900, 880, 30]]} />
  </V>;
};

export const PLANOS_6: Plano[] = [
  { de: INI.i4, virada: true, cam: push(1.0, 1.04, 960, 540, 1020, 580), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.07, 960, 540, 1000, 580), cena: cena2 },
  { de: C.m1, cam: push(1.04, 1.1, 960, 560), cena: m1 },
  { de: C.m2, cam: push(1.1, 1.03, 960, 560), cena: m2 },
  { de: C.m3, cam: push(1.02, 1.09, 960, 560), cena: m3 },
  { de: C.m4, cam: push(1.0, 1.06, 960, 540, 1000, 520), cena: m4 },
  { de: C.mundo, cam: push(1.0, 1.07, 960, 540, 960, 520), cena: cena7 },
  { de: C.manj, cam: push(1.0, 1.07, 960, 540, 1100, 620), cena: cena8 },
  { de: C.cruz, cam: push(1.08, 1.0, 960, 500, 960, 540), cena: cena9 },
  { de: C.cre, cam: push(1.0, 1.06, 960, 540, 1100, 560), cena: cena10 },
  { de: C.golpe, cam: (a) => (a < HIT ? camEntre(a, C.golpe, HIT, [1.0, 960, 540], [1.03, 1020, 600]) : camEntre(a, HIT, HIT + 0.35, [1.14, 1120, 620], [1.08, 1080, 590], Easing.out(Easing.cubic))), tremor: (a) => tremor(a, [HIT], 18, 0.4), cena: golpe },
  { de: C.close, cam: push(1.0, 1.07, 960, 540, 960, 600), cena: close },
  { de: C.vias, cam: push(1.0, 1.08, 960, 540, 760, 620), cena: vias },
  { de: C.salva, cam: push(1.0, 1.06, 960, 540, 1060, 560), cena: salva },
  { de: C.diabo, cam: push(1.0, 1.06, 960, 540, 920, 620), cena: diabo },
  { de: C.jesus, cam: push(1.0, 1.06, 960, 540, 1080, 500), cena: jesusAp },
  { de: C.chaves, cam: push(1.0, 1.05, 960, 540, 1020, 520), cena: chaves },
];
export const APOIO_6: Ap[] = [
  { t: M.que - 0.05, txt: "ESCONDIDA NA *SUA CARA*", ate: C.m1 - 0.05 },
  { t: M.voce - 0.05, txt: "VOCÊ JÁ FALOU *MIL VEZES*", ate: C.mundo - 0.05 },
  { t: M.deus - 0.05, txt: "DEUS AMOU *O MUNDO*" },
  { t: M.deu - 0.05, txt: "DEU O SEU *FILHO*" },
  { t: M.pra - 0.05, txt: "*TODO AQUELE* QUE NELE CRÊ", ate: C.golpe - 0.05 },
  { t: M.vers - 0.05, txt: "O VERSÍCULO *MAIS FAMOSO*", ate: M.desse - 0.2 },
  { t: M.e - 0.05, txt: "E A *CHAVE?*", ate: C.jesus - 0.05 },
  { t: M.jesus - 0.05, txt: "JESUS É QUEM *DIZ*", ate: M.eu - 0.15 },
];
export const SFX_6: Sfx[] = [
  { t: INI.i4 + 0.02, sfx: "pagina", forca: 0.45 }, { t: M.que + 0.1, sfx: "pop", forca: 0.3 }, { t: M.dez - 0.3, sfx: "pano", forca: 0.3 },
  { t: C.m1, sfx: "pop", forca: 0.4 }, { t: C.m2, sfx: "pop", forca: 0.4 }, { t: C.m3, sfx: "whoosh", forca: 0.3 }, { t: C.m4, sfx: "pop", forca: 0.4 },
  { t: M.mundo - 0.05, sfx: "coral_brilho", forca: 0.35 }, { t: C.manj, sfx: "luz", forca: 0.35 }, { t: C.cruz, sfx: "passaros", forca: 0.3 }, { t: M.cre, sfx: "luz_passa", forca: 0.3 },
  { t: HIT, sfx: "papel_arranca", forca: 0.6 }, { t: HIT + 0.02, sfx: "impacto_luz", forca: 0.55 }, { t: M.pereca, sfx: "marca_texto", forca: 0.55 }, { t: C.close + 0.45, sfx: "tilintar", forca: 0.45 },
  { t: C.vias, sfx: "passaros", forca: 0.3 }, { t: C.salva, sfx: "whoosh", forca: 0.35 }, { t: M.tir + 0.25, sfx: "abraco", forca: 0.5 }, { t: M.desse, sfx: "coral_brilho", forca: 0.35 },
  { t: C.diabo, sfx: "corrente", forca: 0.3 }, { t: M.apo + 0.05, sfx: "boing", forca: 0.55 }, { t: M.jesus + 0.05, sfx: "tilintar", forca: 0.5 }, { t: M.chaves, sfx: "coral_brilho", forca: 0.5 }, { t: M.chaves + 0.02, sfx: "tilintar", forca: 0.4 },
];
