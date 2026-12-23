// Ep. 30 — PARTE 4, item 2 "JÁ PERDEU": a sentença · o desfile romano · Paulo e a cruz · placar "fim de jogo" · o condenado fazendo barulho · temporada cancelada.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { JESUS2, PELE } from "../../estilo/v2/pessoa2";
import { Brilhos, CarimboGrande, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, V, w } from "./comum";
import { Campo27, Diabo26, FundoRaios, GENERAL30, PAULO30, Placar30, Rafa, Ref26, RuaRoma30 } from "./kit30";
import { Bandeira4, Barulho4, CaixaArmas4, Caneca4, Capa4, Carro4, Cavalo4, Chifre4, Corredor4, CruzLonge4, Grade4, Martelo4, Papel4, Petalas, Tridente4 } from "./elenco4";

const s_ = Math.sin, abs = Math.abs, L = "#3b2416";
const J = { stroke: L, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const M = {
  porque: w("I2", "porque"), sent: w("I2", "sentença"), dele: w("I2", "dele"), saiu: w("I2", "saiu"),
  general: w("I2b", "general"), venc: w("I2b", "vencia"), ele: w("I2b", "ele"), desf: w("I2b", "desfile"), inim: w("I2b", "inimigo"), atras: w("I2b", "atrás"), sem: w("I2b", "sem"), arma: w("I2b", "arma"), pra: w("I2b", "pra"), ver: w("I2b", "ver"),
  cena: w("I2c", "cena"), cruz: w("I2c", "cruz"), colo: w("I2c", "Colossenses"), jesus: w("I2c", "Jesus"), tirou: w("I2c", "tirou"), armas: w("I2c", "armas"), deles: w("I2c", "deles"), mostrou: w("I2c", "mostrou"), mundo: w("I2c", "mundo"),
  voce: w("I2d", "você"), nao: w("I2d", "não"), emp: w("I2d", "empatada"), cond: w("I2d", "condenado"), bar: w("I2d", "barulho"), corr: w("I2d", "corredor"),
  bar2: w("I2e", "barulho"), assu: w("I2e", "assusta"), muda: w("I2e", "muda"), sent2: w("I2e", "sentença"), final: w("I2e", "final"), escr: w("I2e", "escrito"), apo: w("I2e", "Apocalipse"), nao2: w("I2e", "Não", 2), seg: w("I2e", "segunda"), temp: w("I2e", "temporada"),
};
const GOLPE = D(M.sent + 0.06), SELO = D(M.saiu);
const C = {
  p2: D(M.sent - 0.22), p3: D(w("I2b", "Quando") - 0.08), p4: D(M.ele - 0.08), p5: D(w("I2b", "E") - 0.08), p6: D(M.sem - 0.08),
  p7: D(w("I2c", "Paulo") - 0.08), p8: D(M.colo - 0.08), p9: D(M.jesus - 0.08), p10: D(M.mostrou - 0.16), p11: D(w("I2d", "O") - 0.08),
  p12: D(w("I2d", "É", 2) - 0.08), p13: D(w("I2e", "E") - 0.08), p14: D(w("I2e", "Mas") - 0.08), p15: D(w("I2e", "E", 2) - 0.08), p16: D(M.nao2 - 0.08),
};
/** o general INIMIGO: mesma pele do romano, cabelo curto castanho liso, peitoral cinza de soldado, sem capa e sem arma */
const INIM = { tunica: "#6f7f99", faixa: null, cabeloTipo: "curto" as const, cabelo: "#7a4a2b", barba: "nenhuma" as const, pele: GENERAL30.pele };
/** peitoral por cima da túnica; os braços são redesenhados por cima dele até as mãos (±mx, my) */
const Peitoral: React.FC<{ mx: number; my: number }> = ({ mx, my }) => <g>
  {[-30, -15, 0, 15, 30].map((x) => <path key={x} d={`M${x - 7} -162 L${x + 7} -162 L${x * 1.25 + 7} -112 L${x * 1.25 - 7} -112 Z`} fill="#8f9aa2" {...J} strokeWidth={3} />)}
  <path d="M-44 -238 Q-22 -244 -18 -236 Q0 -222 18 -236 Q22 -244 44 -238 L46 -196 L40 -160 Q0 -148 -40 -160 L-46 -196 Z" fill="#b4bcc2" {...J} />
  <path d="M-30 -212 Q-14 -196 -2 -212 M2 -212 Q14 -196 30 -212 M0 -212 L0 -168" fill="none" stroke={L} strokeWidth={3} opacity={0.55} strokeLinecap="round" />
  <path d="M-42 -170 Q0 -158 42 -170" fill="none" stroke="#8a5631" strokeWidth={9} strokeLinecap="round" />
  {[-1, 1].map((l) => <g key={l}><path d={`M${l * 46} -220 Q${l * 56} -166 ${l * mx} ${my}`} fill="none" stroke={L} strokeWidth={31} strokeLinecap="round" /><path d={`M${l * 46} -220 Q${l * 56} -166 ${l * mx} ${my}`} fill="none" stroke="#6f7f99" strokeWidth={23} strokeLinecap="round" /><circle cx={l * mx} cy={my} r={13} fill={GENERAL30.pele} {...J} strokeWidth={4} /><path d={`M${l * 28} -238 Q${l * 62} -246 ${l * 62} -206 Q${l * 46} -214 ${l * 30} -220 Z`} fill="#c9d0d5" {...J} /></g>)}
</g>;
const GENTE = [
  { mulher: true, tunica: "#8fc0a9", faixa: "#8a5631", cabeloTipo: "longo" as const, cabelo: "#3a2418", pele: PELE.morena },
  { tunica: "#e9b44c", faixa: "#8a5631", cabeloTipo: "curto" as const, cabelo: "#5a3923", barba: "curta" as const, barbaCor: "#5a3923", pele: PELE.media },
  { mulher: true, tunica: "#c98aa0", faixa: null, cabeloTipo: "cacheado" as const, cabelo: "#2f2018", pele: PELE.escura },
  { tunica: "#7fa3c4", faixa: "#4a5f78", cabeloTipo: "curto" as const, cabelo: "#f3efe8", barba: "longa" as const, barbaCor: "#f3efe8", pele: PELE.clara },
];
/** povo na calçada, pulando e jogando pétalas */
const Povo: React.FC<{ a: number; id: string; xs: number[]; y?: number; s?: number; espanto?: boolean; vira?: number; dedo?: boolean }> = ({ a, id, xs, y = 935, s = 1.15, espanto, vira = 0.4, dedo }) => <g>{xs.map((x, i) => <Ps key={i} id={`${id}${i}`} a={a} k={i + 4} x={x} y={y - 20 * abs(s_(a * 7 + i * 1.3))} s={s} {...GENTE[i % 4]} expr={espanto ? "espanto" : i % 2 ? "sorri" : "fala"} vira={x > 960 ? -vira : vira} maoE={dedo && x > 960 ? [-140, -230] : [-84, -270 + 26 * s_(a * 9 + i)]} maoD={dedo && x < 960 ? [140, -230] : [84, -270 + 26 * s_(a * 9 + i + 2)]} />)}</g>;
const Sala: React.FC<{ a: number; cor?: string; risca?: string }> = ({ a, cor = "#fbe6b8", risca = "#f3d596" }) => <g>
  <rect x={-200} y={-200} width={2400} height={1500} fill={cor} />{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-160 + i * 120} -200 L${-160 + i * 120} 900`} stroke={risca} strokeWidth={34} />)}
  <rect x={-200} y={900} width={2400} height={400} fill="#d9a566" /><path d="M-200 900 L2200 900 M-200 990 L2200 990" stroke={L} strokeWidth={5} opacity={0.5} />
  <g filter="url(#t2)"><path d="M1600 560 L1600 250 Q1600 130 1720 130 Q1840 130 1840 250 L1840 560 Z" fill="#a9d6ea" {...J} strokeWidth={9} /><path d="M1720 134 L1720 560 M1600 340 L1840 340" stroke={L} strokeWidth={7} /><circle cx={1784} cy={238} r={38} fill="#fbe29c" {...J} /><path d={`M${1630 + 6 * s_(a)} 470 q20 -30 50 -12 q30 -20 46 8 q22 2 20 22 l-112 0 Z`} fill="#fffdf6" {...J} /></g>
</g>;

// ---------------------------------------------------------------- P1 — "Dois: porque a…": o diabinho em festa; o martelo já vai subindo
const Bancada: React.FC = () => <g filter="url(#t2)"><path d="M1130 800 L1760 800 L1730 1100 L1160 1100 Z" fill="#b9793f" {...J} strokeWidth={7} /><path d="M1100 750 L1790 750 L1790 806 L1100 806 Z" fill="#d9a566" {...J} strokeWidth={7} /><path d="M1210 860 L1690 860 L1676 1030 L1224 1030 Z" fill="#c98f5a" {...J} /><ellipse cx={1290} cy={750} rx={120} ry={26} fill="#8a5631" {...J} /></g>;
const Chapeu: React.FC<{ x: number; y: number; rot: number; s: number }> = ({ x, y, rot, s }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M-52 0 L0 -130 L52 0 Q0 18 -52 0 Z" fill="#f2c94c" {...J} /><path d="M-36 -40 L30 -56 M-18 -86 L14 -94" stroke="#d8392b" strokeWidth={13} /><circle cy={-136} r={17} fill="#e8707c" {...J} /></g>;
const c1 = (a: number) => {
  const sobe = suave(a, M.porque, C.p2), so = 20 * abs(s_(a * 9));
  return <V>
    <Sala a={a} />
    <Bancada />
    <g transform={`translate(1760 640) rotate(${lerp(8, 46, sobe)})`} filter="url(#t2)"><Martelo4 /></g>
    <g filter="url(#t2)">
      <Diabo26 x={720} y={1040 - so} s={2.1} expr="ri" maoE={[-150, -230 + 30 * s_(a * 10)]} maoD={[150, -230 + 30 * s_(a * 10 + 2)]} fase={a * 10} />
      <Chapeu x={720} y={1040 - so - 268 * 2.1} rot={6 * s_(a * 9)} s={1.5} />
      {Array.from({ length: 24 }, (_, i) => <rect key={i} x={430 + ((i * 131) % 640) + 20 * s_(a * 3 + i)} y={((i * 97 + a * 260) % 1000) - 40} width={18} height={26} fill={["#e8707c", "#7fa3c4", "#f2c94c", "#8fc0a9"][i % 4]} stroke={L} strokeWidth={2.4} transform={`rotate(${(i * 40 + a * 200) % 360} ${430 + ((i * 131) % 640) + 9} ${((i * 97 + a * 260) % 1000) - 27})`} />)}
      <Ov id="p4o1" a={a} k={1} x={270} y={1160} s={2.3} expr={a > M.porque + 0.3 ? "surpresa" : "firme"} vira={0.6} olho={[22, -6]} maoE={[-62, -84]} maoD={[110, -170]} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- P2 — GOLPE: o martelo bate, o carimbo SENTENÇA sai; o diabinho murcha
const c2 = (a: number) => {
  const bate = Easing.in(Easing.quad)(k01(a, GOLPE - 0.14, GOLPE)), volta = suave(a, GOLPE + 0.2, GOLPE + 0.55);
  const rot = lerp(lerp(46, -3, bate), 26, volta), m = suave(a, GOLPE, GOLPE + 0.5), pap = salta(a, GOLPE + 0.12, 0.34, 1.2), p = pulso(a, [SELO], 8);
  return <V>
    <Sala a={a} />
    <Bancada />
    <g transform={`translate(1620 640) rotate(${rot})`} filter="url(#t2)"><Martelo4 /></g>
    <g filter="url(#t2)">
      <Diabo26 x={480} y={1070} s={2.1} ss={a >= GOLPE ? [1 + 0.14 * m, 1 - 0.2 * m] : [1, 1]} expr={a < GOLPE ? "susto" : a < SELO ? "medo" : "bravo"} olho={[14, -4]} maoE={a < GOLPE ? [-150, -220] : [-120, -20]} maoD={a < GOLPE ? [150, -220] : [120, -20]} fase={a * 4} suor={a > SELO} />
      <Chapeu x={480 + 90 * m} y={1070 - 268 * 2.1 * (1 - 0.2 * m) + 20 * m} rot={lerp(0, 74, m)} s={1.5} />
    </g>
    <g transform={`translate(1030 ${lerp(1500, 560, pap) + 10 * p}) rotate(-3)`} filter="url(#t2)"><Papel4 /></g>
    <CarimboGrande texto="SENTENÇA" a={a} de={SELO} x={1030} y={540} s={0.62} rot={-9} />
    <g filter="url(#t2)"><Ov id="p4o2" a={a} k={1} x={150} y={1210} s={1.9} expr={a > SELO ? "ri" : "surpresa"} vira={0.6} olho={[22, -8]} pulo={a > SELO ? 18 * abs(s_(a * 9)) : 0} maoE={[-70, -180]} maoD={[108, -188]} /></g>
    {a >= GOLPE && <Impacto a={a} de={GOLPE} x={1300} y={740} r={220} n={12} />}
    {a >= GOLPE && a < GOLPE + 0.7 && <Poeira a={a} de={GOLPE} x={1300} y={748} />}
  </V>;
};
// ---------------------------------------------------------------- o DESFILE (P3 e P4)
const Carruagem: React.FC<{ a: number; x: number; id: string; feliz?: boolean }> = ({ a, x, id }) => {
  const q = 6 * abs(s_(a * 9));
  return <g>
    <g transform={`translate(${x + 500} 1010) scale(1.2)`}><Cavalo4 a={a} passo={a * 9} /></g>
    <Ps id={id} a={a} k={2} x={x - 30} y={925 - q} s={1.75} {...GENERAL30} expr="sorri" vira={0.4} maoE={[-70, -150]} maoD={[116, -290 + 26 * s_(a * 7)]} />
    <g transform={`translate(${x} ${905 - q})`}><Carro4 a={a} ang={a * 190} /></g>
    {/* louros */}
    <g transform={`translate(${x - 30} ${925 - q - 352 * 1.75}) scale(1.75)`}>{[-1, 1].map((l) => [0, 1, 2, 3].map((i) => <ellipse key={`${l}${i}`} cx={l * (50 - i * 13)} cy={14 - i * 11} rx={7} ry={15} fill="#8fb86a" stroke={L} strokeWidth={2.4} transform={`rotate(${l * (10 + i * 22)} ${l * (50 - i * 13)} ${14 - i * 11})`} />))}</g>
  </g>;
};
const c3 = (a: number) => {
  const x = lerp(760, 1080, k01(a, C.p3, C.p4));
  return <V>
    <RuaRoma30 id="p4r3" a={a} />
    <g filter="url(#t2)">
      <Povo a={a} id="p4v3" xs={[170, 380, 1420, 1860]} s={1.1} />
      <Carruagem a={a} x={x} id="p4g3" />
      <Ov id="p4o3" a={a} k={1} x={300} y={1160} s={2.1} expr="ri" vira={0.6} olho={[20, -10]} pulo={20 * abs(s_(a * 8))} maoE={[-64, -90]} maoD={[104, -168 + 14 * s_(a * 10)]} objD={<Bandeira4 a={a} />} />
    </g>
    <Petalas a={a} />
  </V>;
};
const c4 = (a: number) => {
  const e = salta(a, M.desf - 0.1, 0.34, 1.2);
  return <V>
    <g transform="translate(-330 -240) scale(1.3)"><RuaRoma30 id="p4r4" a={a} /></g>
    <g filter="url(#t2)">
      <Povo a={a} id="p4v4" xs={[560, 1720]} s={1.6} y={1060} />
      <g transform={`translate(${lerp(1060, 1140, k01(a, C.p4, C.p5))} 960) scale(1.3) translate(-960 -905)`}><Carruagem a={a} x={960} id="p4g4" /></g>
      <Ov id="p4o4" a={a} k={1} x={330} y={1250} s={2.7} expr={a > M.desf ? "ri" : "surpresa"} vira={0.6} olho={[20, -14]} pulo={20 * abs(s_(a * 9))} maoE={[-70, -200 + 20 * e * s_(a * 9)]} maoD={[108, -172 + 16 * s_(a * 10)]} objD={<Bandeira4 a={a} cor="#f2c94c" />} />
    </g>
    <Petalas a={a} n={60} />
  </V>;
};
// ---------------------------------------------------------------- P5/P6 — o derrotado atrás, sem arma, mãos amarradas
const Fita: React.FC<{ x: number; y: number; s: number; a: number }> = ({ x, y, s, a }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-30 -10 Q0 -18 30 -10 L30 10 Q0 18 -30 10 Z" fill="#e8707c" {...J} strokeWidth={3.4} />
  <path d={`M0 0 C-44 -40 -56 2 -4 4 C-30 22 -26 ${50 + 4 * s_(a * 6)} -18 58 M0 0 C44 -40 56 2 4 4 C30 22 26 ${50 + 4 * s_(a * 6 + 2)} 18 58`} fill="none" stroke={L} strokeWidth={13} strokeLinecap="round" />
  <path d={`M0 0 C-44 -40 -56 2 -4 4 C-30 22 -26 ${50 + 4 * s_(a * 6)} -18 58 M0 0 C44 -40 56 2 4 4 C30 22 26 ${50 + 4 * s_(a * 6 + 2)} 18 58`} fill="none" stroke="#e8707c" strokeWidth={6} strokeLinecap="round" />
  <circle r={9} fill="#d8485a" {...J} strokeWidth={3} />
</g>;
const c5 = (a: number) => {
  const anda = k01(a, C.p5, C.p6), x = lerp(800, 1000, anda), q = 9 * abs(s_(a * 6)), y = 1050 - q, s = 2.1;
  return <V>
    <RuaRoma30 id="p4r5" a={a} />
    <g filter="url(#t2)">
      <Povo a={a} id="p4v5" xs={[190, 430, 620, 1420]} s={1.1} vira={0.6} />
      <g transform={`translate(${lerp(1760, 1960, anda)} 905)`}><Carro4 a={a} ang={a * 150} timao={false} /></g>
      <path d={`M${x + 30} ${y - 150 * s} Q${x + 350} ${y - 100} ${lerp(1610, 1810, anda)} 850`} fill="none" stroke={L} strokeWidth={14} strokeLinecap="round" /><path d={`M${x + 30} ${y - 150 * s} Q${x + 350} ${y - 100} ${lerp(1610, 1810, anda)} 850`} fill="none" stroke="#e8707c" strokeWidth={6} strokeLinecap="round" />
      <Ps id="p4in5" a={a} k={3} x={x} y={y} s={s} {...INIM} expr="triste" vira={0.3} incl={8} rot={2 * s_(a * 6)} maoE={[-14, -150]} maoD={[14, -150]} frente={<Peitoral mx={14} my={-150} />} />
      <Fita x={x + 4} y={y - 150 * s} s={1.7} a={a} />
      <Ov id="p4o5" a={a} k={1} x={290} y={1190} s={2.2} expr="feliz" vira={0.6} olho={[22, -6]} maoE={[-62, -84]} maoD={[106, -160 + 12 * s_(a * 9)]} objD={<Bandeira4 a={a} />} />
    </g>
    <Petalas a={a} n={30} />
  </V>;
};
const c6 = (a: number) => {
  const povo = salta(a, M.pra - 0.1, 0.34, 1.3), x = 1090, y = 1330, s = 3.1, abre = suave(a, M.arma - 0.15, M.arma + 0.15);
  return <V>
    <g transform="translate(-200 -150) scale(1.2)"><RuaRoma30 id="p4r6" a={a} /></g>
    <g filter="url(#t2)">
      <g transform={`translate(0 ${lerp(700, 0, povo)})`}><Povo a={a} id="p4v6" xs={[640, 1560, 1810]} y={1010} s={1.6} espanto dedo /></g>
      <Ps id="p4in6" a={a} k={3} x={x} y={y} s={s} {...INIM} expr={a > M.pra ? "olhos-fechados" : "triste"} incl={7} maoE={[-16 - 6 * abre, -170]} maoD={[16 + 6 * abre, -170]} frente={<Peitoral mx={16 + 6 * abre} my={-170} />} />
      <Fita x={x + 6} y={y - 162 * s} s={2.1} a={a} />
      <Ov id="p4o6" a={a} k={1} x={300} y={1240} s={2.5} expr={a > M.pra ? "ri" : "surpresa"} vira={0.6} olho={[22, -4]} maoE={[-62, -84]} maoD={[128, -154]} />
    </g>
    <Brilhos a={a} pts={[[x - 150, y - 170 * s - 20, 30], [x + 160, y - 170 * s + 10, 26]]} />
    <Petalas a={a} n={24} />
  </V>;
};
// ---------------------------------------------------------------- P7 — Paulo escreve; a cena do desfile vira cruz no pensamento
const c7 = (a: number) => {
  const cz = suave(a, M.cruz - 0.25, M.cruz + 0.15), nv = salta(a, M.cena - 0.3, 0.34, 1.2), pen = 16 * s_(a * 15);
  return <V>
    <Sala a={a} cor="#f6e3c0" risca="#eed4a2" />
    <g filter="url(#t2)">
      <g transform={`translate(560 400) scale(${nv})`}>
        <path d="M-300 30 C-360 -40 -290 -150 -190 -130 C-160 -220 0 -230 50 -160 C130 -220 270 -170 260 -70 C350 -50 340 90 240 100 C220 170 90 180 40 130 C-30 190 -170 170 -190 110 C-260 130 -320 90 -300 30 Z" fill="#fffdf6" {...J} strokeWidth={6} />
        <circle cx={300} cy={140} r={28} fill="#fffdf6" {...J} /><circle cx={370} cy={180} r={17} fill="#fffdf6" {...J} />
        {cz < 0.5 ? <g transform={`scale(${1 - 2 * cz} 1) translate(-30 80) scale(0.38)`}><g transform="translate(240 0)"><Cavalo4 a={a} passo={a * 9} /></g><g transform="translate(-260 -112)"><Carro4 a={a} ang={a * 190} /></g><Ps id="p4g7" a={a} k={2} x={-290} y={-90} s={1.4} {...GENERAL30} expr="sorri" maoD={[110, -290]} /></g>
          : <g transform={`translate(0 90) scale(${(2 * cz - 1) * 0.95} 0.95)`}><CruzLonge4 a={a} /></g>}
      </g>
      <Ps id="p4pa" a={a} k={3} x={1220} y={1330} s={2.7} {...PAULO30} expr={a > M.cruz ? "sorri" : "calmo"} vira={-0.4} incl={-5} maoE={[-70, -170]} maoD={[18 + pen * 0.6, -182]} />
      <path d="M850 860 L1700 860 L1700 920 L850 920 Z M900 920 L930 920 L930 1100 L900 1100 Z M1620 920 L1650 920 L1650 1100 L1620 1100 Z" fill="#b9793f" {...J} strokeWidth={7} />
      <g transform="translate(1180 846)"><path d="M-220 -20 L180 -26 L200 30 L-200 36 Z" fill="#f4e1b9" {...J} /><path d={`M-170 -2 q20 -8 40 0 t40 0 t40 0 M-160 18 q20 -8 40 0 t40 0 ${a > M.cena ? "t40 0 t40 0" : ""}`} fill="none" stroke={L} strokeWidth={5} opacity={0.6} /></g>
      <g transform={`translate(${1220 + (18 + pen * 0.6) * 2.7 + 16} ${1330 - 182 * 2.7}) rotate(30)`}><path d="M0 16 L6 -40 C20 -100 58 -124 86 -138 C84 -100 60 -62 18 -46 Z" fill="#fffaf0" {...J} /></g>
      <g transform="translate(1600 860)"><path d="M-44 0 Q-54 -66 -22 -66 L22 -66 Q54 -66 44 0 Z" fill="#8a5631" {...J} /><ellipse cy={-68} rx={26} ry={9} fill={L} /></g>
      <Ov id="p4o7" a={a} k={1} x={480} y={1220} s={2.2} expr={a > M.cruz ? "doce" : "surpresa"} vira={0.6} olho={[10, -20]} maoE={[-62, -84]} maoD={[92, -168]} objD={<g transform="translate(6 -14)"><path d="M-30 26 Q-40 -22 -14 -22 L14 -22 Q40 -22 30 26 Z" fill="#8a5631" {...J} /><ellipse cy={-24} rx={17} ry={6} fill={L} /></g>} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- P8 — Cl 2:15: o desfile se transforma — Jesus na frente, o diabinho atrás
const Monte: React.FC<{ a: number; x: number }> = ({ a, x }) => <g filter="url(#t2)"><g transform={`translate(${x} 292) scale(1.05)`}><CruzLonge4 a={a} /></g><path d={`M${x - 250} 296 C${x - 150} 292 ${x - 110} 212 ${x} 212 C${x + 110} 212 ${x + 150} 292 ${x + 250} 296 Z`} fill="#a9c77f" {...J} /></g>;
const c8 = (a: number) => {
  const t = a - C.p8, ent = suave(a, C.p8, C.p8 + 0.45), q = 9 * abs(s_(a * 6)), dx = lerp(690, 780, k01(a, C.p8, C.p9)), jx = lerp(2000, 1540, ent);
  return <V>
    <RuaRoma30 id="p4r8" a={a} />
    <Monte a={a} x={1120} />
    <g filter="url(#t2)">
      <Povo a={a} id="p4v8" xs={[240, 1060, 1840]} s={1.05} />
      <g transform={`translate(${lerp(dx - 70, dx - 330, ent)} ${700 - q}) rotate(8)`}><Capa4 a={a} /></g>
      <Diabo26 x={dx} y={1045 - q} s={1.85} expr="bravo" olho={[14, 0]} maoE={[-130, -90]} maoD={[132, -110]} garraD fase={a * 7} />
      <g transform={`translate(${dx + 132 * 1.85} ${1045 - q - 110 * 1.85}) rotate(12)`}><Tridente4 /></g>
      <g transform={`translate(${dx} ${1045 - q - 268 * 1.85})`}><Chifre4 /></g>
      <Ps id="p4j8" a={a} k={2} x={jx} y={1055 - 8 * abs(s_(a * 5))} s={2.15} {...JESUS2} expr="sorri" vira={0.35} maoE={[-70, -140]} maoD={[90, -236]} />
      <Ov id="p4o8" a={a} k={1} x={190} y={1220} s={1.95} expr="surpresa" vira={0.6} olho={[22, -10]} maoE={[-62, -84]} maoD={[108, -166]} objD={<Bandeira4 a={a} />} />
    </g>
    <Petalas a={a} n={34} />
    <rect x={-200} y={-200} width={2400} height={1500} fill="#fff6c8" opacity={t < 0.35 ? 1 - t / 0.35 : 0} />
    <Ref26 x={1140} y={440} txt="CL 2:15" s={1.45 * salta(a, M.colo + 0.45, 0.28)} rot={-3} />
  </V>;
};
// ---------------------------------------------------------------- P9 — "tirou as armas deles": tridente, chifre postiço e capa vão pra caixa
const voa = (a: number, t0: number, de: [number, number], ate: [number, number], alt = 260) => { const k = suave(a, t0, t0 + 0.42); return { x: lerp(de[0], ate[0], k), y: lerp(de[1], ate[1], k) - alt * 4 * k * (1 - k), k }; };
const c9 = (a: number) => {
  const dx = 560, dy = 1060, s = 2.05, tT = M.tirou - 0.05, tC = M.armas - 0.02, tK = M.deles;
  const t1 = voa(a, tT, [dx + 140 * s, dy - 120 * s], [1000, 760]), t2 = voa(a, tC, [dx, dy - 268 * s], [1110, 740], 180), t3 = voa(a, tK, [dx - 70, dy - 180 * s], [1070, 730], 320);
  return <V>
    <Campo27 id="p4c9" />
    <g filter="url(#t2)">
      <g transform="translate(1070 935)"><CaixaArmas4 parte="tras" /></g>
      <g transform={`translate(${t3.x} ${t3.y}) rotate(${400 * t3.k * (1 - t3.k)}) scale(${lerp(1.5, 0.9, t3.k)})`}><Capa4 a={a} /></g>
      <Diabo26 x={dx} y={dy} s={s} expr={a < tT ? "bravo" : a < tC ? "susto" : a < tK + 0.3 ? "medo" : "sonso"} olho={[16, 0]} maoE={a > tK ? [-60, -40] : [-130, -90]} maoD={a < tT ? [140, -120] : a < tK ? [70, -250] : [60, -40]} garraD={a < tT} fase={a * 8} suor={a > tC} />
      <g transform={`translate(${t1.x} ${t1.y}) rotate(${12 + 340 * t1.k})`}><Tridente4 /></g>
      <g transform={`translate(${t2.x} ${t2.y}) rotate(${-360 * t2.k}) scale(${1.2})`}><Chifre4 /></g>
      <g transform="translate(1070 935)"><CaixaArmas4 parte="frente" /></g>
      <Ps id="p4j9" a={a} k={2} x={1620} y={1100} s={2.45} {...JESUS2} expr={a > tK ? "sorri" : "firme"} vira={-0.6} maoE={a > tT - 0.1 ? [-150, -230] : [-70, -130]} maoD={[70, -130]} />
      <Ov id="p4o9" a={a} k={1} x={190} y={1220} s={1.9} expr={a > tT ? "ri" : "firme"} vira={0.6} olho={[22, -6]} pulo={a > tT ? 16 * abs(s_(a * 9)) : 0} maoE={[-70, -180]} maoD={[104, -184]} />
    </g>
    {a >= tT + 0.42 && <Impacto a={a} de={tT + 0.42} x={1070} y={700} r={150} />}
  </V>;
};
// ---------------------------------------------------------------- P10 — "e mostrou pra todo mundo": de mãos abanando, o povo vê
const c10 = (a: number) => {
  const q = 10 * abs(s_(a * 7)), anda = k01(a, C.p10, C.p11), dx = lerp(790, 860, anda), ab = 30 * s_(a * 13);
  return <V>
    <RuaRoma30 id="p4r10" a={a} />
    <Monte a={a} x={1120} />
    <g filter="url(#t2)">
      <Povo a={a} id="p4v10" xs={[140, 340, 530, 1080, 1270, 1830]} s={1.15} dedo />
      <Diabo26 x={dx} y={1060 - q} s={2.05} expr="medo" olho={[0, 6]} maoE={[-160, -120 + ab]} maoD={[160, -120 - ab]} fase={a * 8} suor />
      <Ps id="p4j10" a={a} k={2} x={lerp(1500, 1580, anda)} y={1075 - 8 * abs(s_(a * 5))} s={2.25} {...JESUS2} expr="sorri" vira={0.3} maoE={[-80, -150]} maoD={[96, -246]} />
      <Ov id="p4o10" a={a} k={1} x={300} y={1200} s={2.1} expr="ri" vira={0.6} olho={[20, -8]} pulo={18 * abs(s_(a * 9))} maoE={[-62, -88]} maoD={[108, -170]} objD={<Bandeira4 a={a} />} />
    </g>
    <Petalas a={a} n={60} />
  </V>;
};
// ---------------------------------------------------------------- P11 — "não é guerra empatada": a ovelha desvira o placar
const c11 = (a: number) => {
  const vt = M.nao - 0.05, k = suave(a, vt, vt + 0.5), sx = abs(Math.cos(Math.PI * k)), verso = k > 0.5;
  return <V>
    <Campo27 id="p4c11" />
    <g filter="url(#t2)">
      {[880, 1520].map((x) => <path key={x} d={`M${x - 20} 660 L${x - 26} 1060 L${x + 26} 1060 L${x + 20} 660 Z`} fill="#8a5631" {...J} />)}
      <g transform={`translate(1200 ${520 - 40 * s_(Math.PI * k)}) scale(${1.3 * Math.max(0.03, sx)} 1.3)`}>
        {!verso ? <Placar30 ne="1" nd="1" /> : <g><path d="M-390 -180 L386 -186 L392 176 L-386 182 Z" fill="#b9793f" {...J} strokeWidth={7} /><path d="M-356 -150 L352 -154 L358 146 L-350 150 Z" fill="#fffaf0" {...J} /><text y={-20} fontFamily={FONTE.titulo} fontSize={140} fill={L} textAnchor="middle">FIM DE</text><text y={116} fontFamily={FONTE.titulo} fontSize={156} fill="#c8392b" textAnchor="middle">JOGO</text>{[-300, 300].map((x) => <circle key={x} cx={x} cy={60} r={20} fill="#f2c94c" {...J} />)}</g>}
      </g>
      <Diabo26 x={1780} y={1100} s={1.35} expr={a < vt + 0.3 ? "sonso" : "susto"} olho={[-14, -6]} maoE={a < vt + 0.3 ? [-130, -150] : [-90, -250]} maoD={a < vt + 0.3 ? [60, -80] : [90, -250]} fase={a * 7} suor={a > vt + 0.3} />
      <Ov id="p4o11" a={a} k={1} x={470} y={1200} s={2.45} expr={a > M.emp ? "feliz" : "firme"} vira={0.6} olho={[22, -8]} incl={lerp(0, 6, k)} maoE={[-60, -90]} maoD={[112 + 14 * s_(Math.PI * k), -196]} />
    </g>
    {a >= vt + 0.45 && <Impacto a={a} de={vt + 0.45} x={1200} y={520} r={520} n={16} />}
  </V>;
};
// ---------------------------------------------------------------- P12 — o condenado fazendo barulho no corredor
const c12 = (a: number) => {
  const f = 11, bate = abs(s_((a - M.cond) * f)), hit = Math.pow(1 - bate, 3), mx = 118 + 46 * (1 - bate), forte = a > M.bar - 0.1 ? 1 : 0.6;
  const x = 1190, y = 960, s = 2.1;
  return <V>
    <Corredor4 a={a} />
    <g filter="url(#t2)">
      <Diabo26 x={x} y={y} s={s} preso expr={a > M.bar ? "grita" : "bravo"} olho={[10, 2]} maoE={[-130, -110 + 14 * s_(a * 9)]} maoD={[mx, -150]} garraD garraE fase={a * 8} />
      <Grade4 treme={3 * hit * s_(a * 70)} />
      <g transform={`translate(${x + mx * s} ${y - 150 * s}) rotate(${-10 + 30 * (1 - bate)})`}><Caneca4 /></g>
      <Ov id="p4o12" a={a} k={1} x={lerp(330, 440, k01(a, C.p12, C.p13))} y={1170} s={2.3} expr="doce" vira={0.4} olho={[18, 0]} incl={4 * s_(a * 3)} pulo={8 * abs(s_(a * 5))} maoE={[-96, -196]} maoD={[96, -196]} />
    </g>
    <Barulho4 x={1560} y={645} k={(1 - bate) * forte} r={70} />
    <g opacity={forte}>{[0, 1, 2].map((i) => { const u = ((a * 0.9 + i / 3) % 1); return <text key={i} x={1700 - 40 * i} y={520 - 260 * u} fontFamily={FONTE.titulo} fontSize={90} fill="#e2705a" stroke={L} strokeWidth={3} opacity={1 - u} textAnchor="middle">♪</text>; })}</g>
  </V>;
};
// ---------------------------------------------------------------- P13/P14 — barulho assusta (ovelha no colo do Rafa); a sentença não muda
const Quarto: React.FC<{ a: number; treme?: number; bate: number; bravo?: boolean }> = ({ a, treme = 0, bate, bravo }) => <g>
  <rect x={-200} y={-200} width={2400} height={1500} fill="#cfe8df" />{Array.from({ length: 16 }, (_, i) => <circle key={i} cx={80 + (i % 8) * 260 + (i > 7 ? 130 : 0)} cy={i > 7 ? 560 : 320} r={12} fill="#a9d3c6" />)}
  <rect x={-200} y={900} width={2400} height={400} fill="#d9a566" /><path d="M-200 900 L2200 900 M-200 1000 L2200 1000" stroke={L} strokeWidth={5} opacity={0.5} />
  <g filter="url(#t2)" transform={`translate(${treme} 0)`}>
    <rect x={1430} y={200} width={400} height={440} fill="#a9d6ea" {...J} strokeWidth={8} /><circle cx={1760} cy={270} r={40} fill="#fbe29c" {...J} /><path d="M1430 560 Q1630 480 1830 570 L1830 640 L1430 640 Z" fill="#a9c77f" {...J} />
    <Diabo26 x={1630} y={720} s={1.15} expr={bravo ? "bravo" : "grita"} maoE={[-110, -150 - 60 * bate]} maoD={[60, -130]} fase={a * 12} />
    <g transform={`translate(${1630 - 110 * 1.15} ${720 - (150 + 60 * bate) * 1.15}) rotate(${-30 * bate})`}><ellipse rx={66} ry={20} fill="#8fa0a8" {...J} /><path d="M-66 0 Q-60 56 0 58 Q60 56 66 0" fill="#c3ced3" {...J} /></g>
    <path d="M1400 640 L1860 640 L1860 700 L1400 700 Z" fill="#fffaf0" {...J} strokeWidth={7} /><path d="M1430 200 L1830 200" stroke={L} strokeWidth={14} />
  </g>
</g>;
const c13 = (a: number) => {
  const sus = M.assu - 0.1, k = suave(a, sus, sus + 0.3), bate = abs(s_(a * 13)), tm = a > M.bar2 ? 8 * s_(a * 55) * (0.4 + pulso(a, [sus], 3)) : 0;
  const ox = lerp(440, 850, k), oy = lerp(1140, 930, k) - 260 * s_(Math.PI * k);
  return <V>
    <Quarto a={a} treme={tm * 0.5} bate={bate} />
    <g filter="url(#t2)">
      <Rafa id="p4rf13" a={a} k={2} x={850} y={1270} s={2.7} expr={k > 0.9 ? "espanto" : "calmo"} vira={0.3} maoE={[lerp(-66, -46, k), lerp(-130, -148, k)]} maoD={[lerp(66, 54, k), lerp(-130, -148, k)]} />
      <Ov id="p4o13" a={a} k={1} x={ox + (k >= 1 ? 4 * s_(a * 40) : 0)} y={oy} s={1.75} expr={a > sus ? "medo" : "feliz"} vira={0.3} olho={[16, -8]} rot={lerp(0, -8, k)} orelha={k} maoE={a > sus ? [-70, -170] : [-62, -84]} maoD={a > sus ? [70, -170] : [62, -84]} />
    </g>
    <Barulho4 x={1500} y={500} k={bate * (a > M.bar2 - 0.1 ? 1 : 0.3)} r={90} />
  </V>;
};
const c14 = (a: number) => {
  const bate = abs(s_(a * 13)), firme = a > M.muda - 0.05, al = suave(a, C.p14, C.p14 + 0.5);
  return <V>
    <Quarto a={a} treme={3 * s_(a * 55)} bate={bate} bravo />
    <g filter="url(#t2)">
      <g transform={`translate(1070 500) scale(${1 + 0.05 * pulso(a, [M.sent2], 6)})`}><g transform="rotate(-2)"><rect x={-286} y={-356} width={572} height={712} fill="#f2c94c" {...J} strokeWidth={8} /><g transform="scale(1.1)"><Papel4 /></g></g></g>
    </g>
    <g transform="translate(1070 490) rotate(-9)" filter="url(#tinta)"><rect x={-270} y={-72} width={540} height={144} fill="#fffaf0" stroke={COR.verm} strokeWidth={12} /><text y={38} fontFamily={FONTE.titulo} fontSize={106} fill={COR.verm} textAnchor="middle">SENTENÇA</text></g>
    <g filter="url(#t2)">
      <Rafa id="p4rf14" a={a} k={2} x={260} y={1280} s={2.45} expr={firme ? "sorri" : "espanto"} vira={0.5} incl={lerp(-6, 3, al)} maoE={[-60, -130]} maoD={[46, -170]} />
      <Ov id="p4o14" a={a} k={1} x={580} y={1170} s={2.15} expr={firme ? "firme" : "surpresa"} vira={0.6} olho={[22, -10]} maoE={[-62, -84]} maoD={[126, -176]} />
    </g>
    <Barulho4 x={1600} y={520} k={bate * (1 - 0.7 * suave(a, M.muda, M.sent2))} r={90} />
  </V>;
};
// ---------------------------------------------------------------- P15 — "o final dele já tá escrito": a borracha não apaga
const c15 = (a: number) => {
  const mk = suave(a, M.escr - 0.1, M.escr + 0.35), er = a > M.escr + 0.2, vai = 46 * s_(a * 16);
  const x = 1600, y = 1060, s = 1.95;
  return <V>
    <FundoRaios a={a} cx={960} cy={520} /><ellipse cx={1010} cy={540} rx={720} ry={500} fill="#fff6c8" opacity={0.8} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <path d="M880 850 L1140 850 L1180 1100 L840 1100 Z" fill="#b9793f" {...J} strokeWidth={7} />
      <path d="M500 310 Q740 250 1010 320 Q1280 250 1520 310 L1520 860 Q1280 810 1010 876 Q740 810 500 860 Z" fill="#8a3b2e" {...J} strokeWidth={8} />
      <path d="M534 290 Q760 236 1010 300 L1010 840 Q760 782 534 830 Z M1010 300 Q1260 236 1486 290 L1486 830 Q1260 782 1010 840 Z" fill="#fffaf0" {...J} strokeWidth={6} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => [600, 1062].map((bx) => <path key={`${i}${bx}`} d={`M${bx} ${370 + i * 60} q24 -12 48 0 t48 0 t48 0 t48 0 t48 0 t48 0 t${i % 2 ? 24 : 60} 0`} fill="none" stroke={L} strokeWidth={8} opacity={0.45} strokeLinecap="round" />))}
      <path d={`M1056 550 L${1056 + 390 * mk} 544 L${1056 + 390 * mk} 618 L1056 624 Z`} fill="#f7d34a" opacity={0.6} />
      {mk > 0.95 && <path d="M1062 660 q40 -10 390 -6" fill="none" stroke="#c8392b" strokeWidth={10} strokeLinecap="round" />}
      <Diabo26 x={x} y={y} s={s} expr={er ? "esforco" : "susto"} olho={[-14, -2]} maoE={er ? [(1440 + vai - x) / s, (606 - y) / s] : [-150, -150]} maoD={[90, -60]} garraE fase={a * 12} suor={er} />
      {er && <g transform={`translate(${1420 + vai} 600) rotate(${-24 + vai * 0.15})`}><rect x={-60} y={-30} width={120} height={60} rx={12} fill="#f6a9b0" {...J} /><rect x={-60} y={-30} width={46} height={60} rx={10} fill="#7fa3c4" {...J} /></g>}
      {er && Array.from({ length: 6 }, (_, i) => { const u = (a * 1.7 + i / 6) % 1; return <circle key={i} cx={1380 + i * 24 + vai * 0.4} cy={650 + 180 * u} r={8} fill="#f6a9b0" stroke={L} strokeWidth={2.4} opacity={1 - u} />; })}
      <Ov id="p4o15" a={a} k={1} x={290} y={1180} s={2.3} expr={er ? "ri" : "doce"} vira={0.6} olho={[22, -6]} pulo={er ? 14 * abs(s_(a * 8)) : 0} maoE={[-62, -84]} maoD={[112, -170]} />
    </g>
    <Brilhos a={a} pts={[[470, 320, 30], [1540, 260, 28], [1000, 230, 34]]} />
    <Ref26 x={1010} y={190} txt="AP 20:10" s={1.45 * salta(a, M.apo - 0.05, 0.28)} rot={-3} />
  </V>;
};
// ---------------------------------------------------------------- P16 — não tem segunda temporada
const c16 = (a: number) => {
  const sl = M.temp - 0.02, ch = a > sl + 0.08, e = salta(a, C.p16, 0.3, 1.2), p = pulso(a, [sl], 8);
  return <V>
    <Sala a={a} cor="#f2cfa4" risca="#ebc08e" />
    <g filter="url(#t2)">
      <g transform={`translate(1010 ${lerp(1500, 530, e) + 10 * p}) rotate(-1.5)`}>
        <rect x={-330} y={-420} width={660} height={840} rx={16} fill="#8a3b2e" {...J} strokeWidth={9} /><rect x={-300} y={-390} width={600} height={780} fill="#fbe29c" {...J} />
        <text y={-254} fontFamily={FONTE.titulo} fontSize={138} fill={L} textAnchor="middle">O DIABO</text>
        {Array.from({ length: 14 }, (_, i) => <path key={i} d="M0 0 L-44 -330 L44 -330 Z" fill="#f6c95a" opacity={0.55} transform={`translate(0 30) rotate(${i * 25.7 + a * 6}) scale(0.72)`} />)}
        <Diabo26 x={0} y={190} s={1.25} expr="sonso" maoE={[-130, -90]} maoD={[120, -150]} fase={a * 6} coroa={[0, -2, 8]} />
        <rect x={-300} y={220} width={600} height={140} fill="#fffaf0" {...J} /><text y={326} fontFamily={FONTE.titulo} fontSize={96} fill="#c8392b" textAnchor="middle">TEMPORADA 2</text>
      </g>
      <Diabo26 x={1650} y={1070} s={1.75} expr={ch ? "grita" : "ri"} olho={[-14, -6]} maoE={ch ? [-80, -250] : [-160, -200]} maoD={ch ? [80, -250] : [110, -90]} fase={a * (ch ? 14 : 6)} />
      {ch && [-1, 1].map((l) => [0, 1].map((i) => { const u = (a * 2 + i * 0.5) % 1; return <path key={`${l}${i}`} transform={`translate(${1650 + l * (60 + u * 90)} ${1070 - 190 * 1.75 + u * u * 200}) scale(1.6)`} d="M0 -14 q11 16 0 24 q-11 -8 0 -24 z" fill="#bfdcea" stroke={L} strokeWidth={2.6} />; }))}
      <Ov id="p4o16" a={a} k={1} x={360} y={1190} s={2.3} expr={ch ? "ri" : "firme"} vira={0.6} olho={[22, -8]} pulo={ch ? 22 * abs(s_(a * 9)) : 0} maoE={ch ? [-90, -190] : [-62, -84]} maoD={ch ? [100, -190] : [104, -150]} />
    </g>
    <CarimboGrande texto="CANCELADA" a={a} de={sl} x={1010} y={600} s={0.72} rot={-13} />
  </V>;
};

export const PLANOS_4: Plano[] = [
  { de: INI.i2, virada: true, cam: push(1.0, 1.05, 960, 540, 900, 560), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.04, 960, 540, 1020, 560), tremor: (a) => tremor(a, [GOLPE + 0.02], 14, 0.34), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.04, 960, 540, 1040, 560), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 1100, 540), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 960, 580), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.06, 960, 540, 1060, 600), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.05, 960, 540, 960, 540), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.04, 960, 540, 1000, 540), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.05, 960, 540, 960, 620), cena: c9 },
  { de: C.p10, cam: push(1.04, 1.0, 960, 580, 960, 540), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.04, 960, 540, 1100, 540), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.05, 960, 540, 900, 600), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.05, 960, 540, 1020, 540), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.05, 960, 540, 1060, 540), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.04, 960, 540, 1010, 560), cena: c16 },
];
export const APOIO_4: Ap[] = [
  { t: M.porque - 0.05, txt: "ELE JÁ FOI *JULGADO*", ate: C.p3 - 0.1 },
  { t: M.venc - 0.05, txt: "QUEM VENCE, *DESFILA*", ate: C.p5 - 0.1 },
  { t: M.inim - 0.05, txt: "O DERROTADO VAI *ATRÁS*", ate: C.p7 - 0.1 },
  { t: M.cena - 0.05, txt: "PAULO USOU ESSA *CENA*", ate: C.p8 - 0.1 },
  { t: M.tirou - 0.05, txt: "JESUS *DESARMOU* ELES", ate: C.p10 - 0.1 },
  { t: M.mostrou - 0.05, txt: "NA FRENTE DE *TODO MUNDO*", ate: C.p11 - 0.1 },
  { t: M.emp - 0.05, txt: "*NÃO* TÁ EMPATADO", ate: C.p12 - 0.1 },
  { t: M.cond - 0.05, txt: "É UM *CONDENADO*", ate: C.p13 - 0.1 },
  { t: M.muda - 0.05, txt: "BARULHO *NÃO MUDA* NADA", ate: C.p15 - 0.1 },
  { t: M.final - 0.05, txt: "O FINAL TÁ *ESCRITO*", ate: C.p16 - 0.1 },
];
export const SFX_4: Sfx[] = [
  { t: INI.i2 + 0.1, sfx: "risadinha", forca: 0.35 }, { t: GOLPE, sfx: "baque", forca: 0.6 }, { t: SELO, sfx: "carimbo", forca: 0.55 },
  { t: C.p3, sfx: "multidao", forca: 0.3 }, { t: M.desf, sfx: "sinos_alegria", forca: 0.35 }, { t: M.sem, sfx: "pano", forca: 0.35 }, { t: M.pra, sfx: "pop", forca: 0.35 },
  { t: C.p7 + 0.1, sfx: "caneta", forca: 0.4 }, { t: M.cruz - 0.2, sfx: "luz", forca: 0.4 }, { t: C.p8, sfx: "whoosh", forca: 0.45 }, { t: M.colo + 0.45, sfx: "coral_brilho", forca: 0.4 },
  { t: M.tirou + 0.3, sfx: "tum", forca: 0.4 }, { t: M.armas + 0.35, sfx: "tum", forca: 0.4 }, { t: M.deles + 0.35, sfx: "pano", forca: 0.4 }, { t: M.mundo, sfx: "multidao", forca: 0.3 },
  { t: M.nao - 0.05, sfx: "whoosh", forca: 0.45 }, { t: M.nao + 0.42, sfx: "ding", forca: 0.45 },
  { t: M.cond, sfx: "tilintar", forca: 0.4 }, { t: M.bar, sfx: "tilintar", forca: 0.45 }, { t: M.corr, sfx: "tilintar", forca: 0.4 },
  { t: M.bar2, sfx: "tum", forca: 0.45 }, { t: M.assu - 0.1, sfx: "boing", forca: 0.5 }, { t: M.sent2, sfx: "carimbo", forca: 0.35 },
  { t: C.p15 + 0.05, sfx: "livro_abre", forca: 0.4 }, { t: M.escr, sfx: "marca_texto", forca: 0.4 }, { t: C.p16 + 0.05, sfx: "whoosh", forca: 0.35 }, { t: M.temp, sfx: "carimbo", forca: 0.6 },
];
