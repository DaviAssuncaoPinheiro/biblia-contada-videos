// Ep. 25 — PARTE 7 (final): a cadeira vazia, Paulo e a esperança, a flor que rompe a terra, o reencontro e a mesa do Reino.
// Tudo de dia, claro e quente. A cadeira nunca se mexe. A vó só aparece no reencontro, à mesa e na foto.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { FONTE } from "../../estilo/tintaPapel";
import { ABRAAO2, JESUS2, Pao2, PELE } from "../../estilo/v2/pessoa2";
import { Arvore2, Ceu2, Cipreste2, Flores2, Morro2, Nuvem2, Passaros2, Pedra2, Sol2 } from "../../estilo/v2/cenario2";
import { Brilhos, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { c01, D, ET, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Bolo, CadeiraVazia, Cozinha, FotoVo, Garrafa25, JACO_PRE, Mae, Mesa, Placa, Vo, Xicara } from "./kit25";
import { AviaoCoracao, Borboleta, Braco7, Celular7, CestaPao, Cor7, FlorNova, ISAQUE7, Jarro7, Margarida, MesaReino, PAI7, PAULO7, Taca7, TufosPaulo, Uvas7, XicaraVirada } from "./elenco7";

const L = MASC.linha, s_ = Math.sin;
const M = {
  vazia: w("F1", "vazia"), paulo: w("F1", "Paulo"), nao: w("F1", "não"), tristes: w("F1", "tristes"), esp: w("F1", "esperança"), quem: w("F1", "Quem", 2), vai: w("F1", "vai"), ress: w("F1", "ressuscitar"),
  junto: w("F2", "junto"), senhor: w("F2", "Senhor"), sempre: w("F2", "sempre"), nao2: w("F2", "Não"), longe: w("F2", "longe"), sentado: w("F2", "Sentado"), lado: w("F2", "lado"),
  manda: w("F3", "Manda"), guarda: w("F3", "guarda"), lugar: w("F3", "lugar"),
};
const C = {
  paulo: D(M.paulo - 0.08), perg: D(M.nao - 0.08), rolo: D(M.tristes + 0.95), flor: D(M.quem - 0.1), corre: D(M.ress + 0.95),
  abraco: D(M.junto - 0.06), longe: D(M.nao2 - 0.08), mesa: D(M.sentado - 0.1), cel: D(M.manda - 0.08),
};

// ---------------------------------------------------------------- F1a — a mesa do café e a cadeira dela
const cadeira = (a: number) => {
  const olha = suave(a, INI.final + 0.25, INI.final + 0.6), poe = suave(a, M.vazia - 0.35, M.vazia + 0.35), solta = M.vazia + 0.4, volta = suave(a, solta, solta + 0.4);
  const flor = <Margarida s={1.25} rot={lerp(-8, 74, poe)} />;
  return (
    <V>
      <Cozinha a={a} retrato={false} gel={false} luz={0.14} />
      <ellipse cx={1060} cy={560} rx={330} ry={360} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
      <g filter="url(#t2)">
        <g transform="translate(1060 930) scale(1.62)"><CadeiraVazia /></g>
        <Mae id="p7am" a={a} x={300} y={1150} s={2.05} expr={a > M.vazia + 0.2 ? "sorri" : "calmo"} vira={0.6 * olha} incl={6 * olha + s_(a * 1.3)} maoE={[-56, -128]} maoD={[lerp(66, 4, poe), lerp(-128, -196, poe)]} />
        <Ps id="p7ap" {...PAI7} a={a} k={5} x={1650} y={1160} s={2.05} expr="calmo" vira={-0.65 * olha} incl={-5 * olha - s_(a * 1.1)} maoE={[-76, -130]} maoD={[50, -130]} />
        <Ov id="p7ao" a={a} k={1} x={660} y={985} s={2.05} expr={a > solta ? "doce" : "triste"} vira={0.65 * olha} olho={[18 * olha, 4]} incl={lerp(2, 9, olha) + s_(a * 1.7)} orelha={0.25} maoE={[-58, -84]} maoD={[lerp(lerp(72, 150, poe), 74, volta), lerp(lerp(-130, -86, poe), -80, volta)]} objD={a < solta ? flor : undefined} />
      </g>
      <Mesa x0={60} x1={1860} y0={770} alt={170} />
      <g filter="url(#t2)">
        <g transform="translate(470 772)"><Bolo s={0.62} /></g><g transform="translate(190 776)"><Xicara a={a} s={1.05} cor="#e8a24a" /></g>
        <g transform="translate(985 782) scale(1.22)"><XicaraVirada /></g>
        <g transform="translate(1232 684) scale(0.78)"><FotoVo id="p7a" w={180} h={216} pe brilho={k01(a, INI.final + 0.5, INI.final + 1.3)} /></g>
        <g transform="translate(1420 778)"><Xicara a={a} s={1.1} /></g><g transform="translate(1790 778) scale(0.8)"><Garrafa25 /></g>
        {a >= solta && <g transform="translate(975 768)"><Margarida s={1.25} rot={74} /></g>}
      </g>
      <Brilhos a={a} pts={[[880, 330, 22], [1262, 300, 28], [1210, 540, 18]]} />
    </V>
  );
};

// ---------------------------------------------------------------- F1b — Paulo escreve
const Sala: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#f3e3c0" />
    {Array.from({ length: 9 }, (_, r) => Array.from({ length: 13 }, (_, i) => <path key={`${r}-${i}`} d={`M${-190 + i * 180 + (r % 2) * 90} ${-60 + r * 100} h${132 - (i % 3) * 18}`} stroke="#d9c091" strokeWidth={7} strokeLinecap="round" opacity={0.7} />))}
    <g filter="url(#t2)">
      <clipPath id="p7jan"><path d="M160 660 L160 280 Q390 40 620 280 L620 660 Z" /></clipPath>
      <g clipPath="url(#p7jan)"><rect x={100} y={60} width={600} height={620} fill="#a9d6ea" /><Sol2 x={500} y={250} r={46} n={12} /><Nuvem2 x={250 + ((a * 10) % 260)} y={300} s={0.7} />
        <Morro2 d="M100 540 Q300 420 460 500 Q560 460 700 500 L700 700 L100 700 Z" cor="#c3d69c" /><Cipreste2 x={230} y={600} s={0.75} /><Arvore2 x={520} y={650} s={0.7} seed={4} /></g>
      <path d="M160 660 L160 280 Q390 40 620 280 L620 660 Z" fill="none" stroke={L} strokeWidth={26} /><path d="M160 660 L160 280 Q390 40 620 280 L620 660 Z" fill="none" stroke="#d9b98a" strokeWidth={15} />
      <rect x={126} y={650} width={528} height={34} rx={8} fill="#c98a4e" stroke={L} strokeWidth={4.5} />
      {/* estante de rolos */}
      {[300, 500].map((y) => <g key={y}><path d={`M1420 ${y} L1860 ${y} L1860 ${y + 26} L1420 ${y + 26} Z`} fill="#b9793f" stroke={L} strokeWidth={4.5} />
        {[1480, 1560, 1640, 1720].map((x, i) => <g key={x} transform={`translate(${x + (y > 400 ? 40 : 0)} ${y - 30})`}><rect x={-34} y={-28} width={68} height={56} rx={10} fill="#f6e6bd" stroke={L} strokeWidth={4} /><circle r={16} fill="#e9d29a" stroke={L} strokeWidth={3} /><path d="M-34 -28 v56" stroke={["#c2513a", "#4f7397", "#8a5631", "#7f9c6c"][i]} strokeWidth={12} /></g>)}</g>)}
      <g transform="translate(830 690)"><path d="M-44 -150 L44 -150 Q30 -116 54 -88 Q80 -40 44 0 L-44 0 Q-80 -40 -54 -88 Q-30 -116 -44 -150 Z" fill="#d07a48" stroke={L} strokeWidth={4.5} /><path d="M-60 -64 Q0 -48 60 -64" fill="none" stroke="#f6dba0" strokeWidth={9} />{[-30, 0, 32].map((x, i) => <path key={x} d={`M${x * 0.5} -150 q${x} -50 ${x * 1.4 + 3 * s_(a * 1.6 + i)} ${-96 - i * 8}`} stroke="#7f9c6c" strokeWidth={9} fill="none" strokeLinecap="round" />)}</g>
    </g>
    <path d="M170 660 L620 660 L1300 1200 L520 1200 Z" fill="#fff3c0" opacity={0.4} />
  </g>
);
const Tampo: React.FC<{ y: number }> = ({ y }) => <g><path d={`M-100 ${y} L2020 ${y} L2020 1300 L-100 1300 Z`} fill="#b9793f" stroke={L} strokeWidth={5} /><path d={`M-100 ${y + 70} L2020 ${y + 70} M200 ${y + 26} h320 M900 ${y + 40} h420 M1500 ${y + 24} h240 M400 ${y + 200} h500 M1200 ${y + 240} h420`} stroke={L} strokeWidth={3.5} opacity={0.35} /></g>;
const Pena7: React.FC = () => <g><path d="M0 0 C16 -50 56 -120 122 -168 C116 -100 80 -44 16 -14 Z" fill="#fffaf0" stroke={L} strokeWidth={4} strokeLinejoin="round" /><path d="M-2 4 L92 -130" stroke={L} strokeWidth={4} strokeLinecap="round" /></g>;
const Tinteiro: React.FC = () => <g><path d="M-44 -66 L44 -66 L56 0 L-56 0 Z" fill="#4f7397" stroke={L} strokeWidth={4.5} strokeLinejoin="round" /><ellipse cx={0} cy={-66} rx={44} ry={11} fill="#2c2438" stroke={L} strokeWidth={4} /></g>;
const paulo1 = (a: number) => {
  const olha = suave(a, C.paulo + 0.55, C.paulo + 0.85), escreve = (1 - olha) * 9 * s_(a * 22);
  const mao: [number, number] = [60 + escreve * 0.8, -178 + escreve * 0.3];
  return (
    <V>
      <Sala a={a} />
      <g filter="url(#t2)"><Ps id="p7p1" {...PAULO7} a={a} k={4} x={960} y={1270} s={2.75} expr={olha > 0.5 ? "sorri" : "calmo"} vira={lerp(0.35, 0, olha)} incl={lerp(7, -3, olha)} maoE={[-72, -170]} maoD={mao} frente={<TufosPaulo />} /></g>
      <Tampo y={850} />
      <g filter="url(#t2)">
        <path d="M660 872 L1270 866 L1300 1010 L630 1016 Z" fill="#f6e6bd" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
        {[900, 928, 956, 984].map((y, i) => <path key={y} d={`M700 ${y} h${lerp(0, 520 - i * 60, k01(a, C.paulo + i * 0.18, C.paulo + 0.4 + i * 0.18))}`} stroke="#5c4a36" strokeWidth={8} strokeLinecap="round" strokeDasharray="46 14" opacity={0.7} />)}
        <rect x={622} y={864} width={46} height={160} rx={20} fill="#e9d29a" stroke={L} strokeWidth={4.5} />
        <g transform={`translate(${960 + (mao[0] + 9) * 2.75} ${1270 + (mao[1] + 4) * 2.75})`}><Pena7 /></g>
        <g transform="translate(1400 900)"><Tinteiro /></g>
        <g transform="translate(400 920)"><path d="M-70 -20 Q0 24 70 -20 Q60 -44 0 -44 Q-60 -44 -70 -20 Z" fill="#c98a4e" stroke={L} strokeWidth={4.5} /><path d="M66 -30 q22 -8 18 -30 q-20 2 -26 24" fill="#c98a4e" stroke={L} strokeWidth={4} /><path d="M82 -62 q-14 -22 2 -40 q16 20 6 40 Z" fill="#f6b13c" stroke={L} strokeWidth={3} /></g>
      </g>
      {ET("1TS 4:13", C.paulo + 0.25, 1610, 140, 76, 3)}
    </V>
  );
};
const perg = (a: number) => {
  const k = k01(a, C.perg + 0.15, C.rolo - 0.08), letras = "ESPERANÇA", n = k * letras.length;
  const px = 360 + Math.min(k, 0.999) * 900, py = 620 + 22 * s_(a * 24) * (k < 1 ? 1 : 0);
  return (
    <V>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#b9793f" />
      {[60, 250, 470, 720, 1010].map((y, i) => <path key={y} d={`M-100 ${y} q500 ${i % 2 ? 26 : -22} 1000 0 t1100 0`} fill="none" stroke={L} strokeWidth={4} opacity={0.3} />)}
      <path d="M-200 -200 L900 -200 L1500 1300 L400 1300 Z" fill="#fff3c0" opacity={0.3} />
      <g filter="url(#t2)">
        <path d="M190 150 L1560 132 L1584 920 L170 938 Z" fill="#f8eac4" stroke={L} strokeWidth={6} strokeLinejoin="round" />
        {[150, 1570].map((x) => <g key={x}><rect x={x - 48} y={110} width={96} height={870} rx={44} fill="#e9d29a" stroke={L} strokeWidth={6} /><circle cx={x} cy={100} r={38} fill="#a86b3c" stroke={L} strokeWidth={5} /><path d={`M${x - 20} 150 v790`} stroke="#fff6dc" strokeWidth={10} strokeLinecap="round" /></g>)}
        {[240, 300, 360, 420].map((y, i) => <path key={y} d={`M290 ${y} h${[1140, 1050, 1170, 800][i]}`} stroke="#5c4a36" strokeWidth={13} strokeLinecap="round" strokeDasharray="90 24 50 22 130 26" opacity={0.45} />)}
        {[780, 846].map((y, i) => <path key={y} d={`M290 ${y} h${i ? 560 : 1120}`} stroke="#5c4a36" strokeWidth={13} strokeLinecap="round" strokeDasharray="70 24 120 22" opacity={0.25} />)}
        <path d={`M330 660 h${1060 * k}`} stroke="#f7d24a" strokeWidth={26} strokeLinecap="round" opacity={k > 0.02 ? 0.85 : 0} />
      </g>
      <clipPath id="p7esc"><rect x={300} y={440} width={(1100 * n) / letras.length + 1} height={240} /></clipPath>
      <g clipPath="url(#p7esc)"><text x={850} y={620} fontFamily={FONTE.titulo} fontSize={164} fill="#8e2f28" textAnchor="middle" textLength={1040} lengthAdjust="spacingAndGlyphs">{letras}</text></g>
      <g filter="url(#t2)">
        <g transform={`translate(${px} ${py})`}>
          <Braco7 de={[1900 - px, 1240 - py]} ate={[70, 62]} lado={1} cor="#8e3b4a" pele={PELE.media} s={3.2} curva={0.1} />
          <g transform="scale(2.1)"><Pena7 /></g><circle cx={52} cy={34} r={30} fill={PELE.media} stroke={L} strokeWidth={6} />
        </g>
        <g transform="translate(1760 420) scale(1.6)"><Tinteiro /></g>
      </g>
      {ET("1TS 4:13", C.perg - 1, 1640, 120, 60, 3)}
    </V>
  );
};
const rolo = (a: number) => {
  const br = suave(a, M.esp - 0.05, M.esp + 0.25), ent = salta(a, C.rolo, 0.3, 1.3);
  return (
    <V>
      <Sala a={a} />
      <ellipse cx={960} cy={760} rx={760} ry={430} fill="#fff1b8" opacity={0.8 * br} filter="url(#bri2)" />
      <g filter="url(#t2)"><Ps id="p7p3" {...PAULO7} a={a} k={4} x={960} y={1300} s={2.75} expr="sorri" vira={0} incl={-4 + 1.5 * s_(a * 2.2)} maoE={[-138, -150]} maoD={[138, -150]} frente={<TufosPaulo />} /></g>
      <g transform={`translate(960 ${lerp(940, 844, ent)})`} filter="url(#t2)">
        <path d="M-356 -88 L356 -92 L360 92 L-360 96 Z" fill="#f8eac4" stroke={L} strokeWidth={6} />
        <text x={0} y={42} fontFamily={FONTE.titulo} fontSize={114} fill="#8e2f28" textAnchor="middle" textLength={620} lengthAdjust="spacingAndGlyphs">ESPERANÇA</text>
        {[-384, 384].map((x) => <g key={x}><rect x={x - 32} y={-116} width={64} height={232} rx={30} fill="#e9d29a" stroke={L} strokeWidth={6} /><circle cx={x} cy={-126} r={24} fill="#a86b3c" stroke={L} strokeWidth={5} /><circle cx={x} cy={126} r={24} fill="#a86b3c" stroke={L} strokeWidth={5} /><circle cx={x + (x < 0 ? 8 : -8)} cy={18} r={38} fill={PELE.media} stroke={L} strokeWidth={6} /></g>)}
      </g>
      <Brilhos a={a} pts={[[520, 700, 40 * br], [1430, 720, 46 * br], [1340, 420, 28 * br], [600, 470, 24 * br]]} />
    </V>
  );
};

// ---------------------------------------------------------------- F1c — a flor rompe a terra (golpe principal)
const Campo: React.FC<{ a: number; ceu?: "aurora" | "gloria" | "dia"; id: string; sol?: [number, number] }> = ({ a, ceu = "gloria", id, sol }) => (
  <g>
    <Ceu2 tipo={ceu} id={id} />
    {sol && <Sol2 x={sol[0]} y={sol[1]} r={96} n={16} />}
    <Nuvem2 x={240 + a % 60 * 8} y={190} s={1.1} /><Nuvem2 x={1660 - (a % 60) * 5} y={300} s={0.8} />
    <g filter="url(#t2)">
      <Morro2 longe d="M-200 600 Q260 430 700 570 Q1180 420 1500 540 Q1800 470 2120 560 L2120 900 L-200 900 Z" cor="#cfdcae" />
      {[170, 250, 1590, 1700, 1780].map((x, i) => <Cipreste2 key={x} x={x} y={590 - (i % 2) * 20} s={0.55} longe />)}
      <Morro2 d="M-200 700 Q420 590 960 690 Q1500 790 2120 640 L2120 1300 L-200 1300 Z" cor="#a9c77f" />
      <Arvore2 x={130} y={720} s={1.15} seed={5} /><Arvore2 x={1810} y={700} s={1.25} seed={9} cor="#8fb36a" />
      <Morro2 d="M-200 850 Q500 790 960 850 Q1500 910 2120 830 L2120 1300 L-200 1300 Z" cor="#8fb36a" />
    </g>
  </g>
);
const CAMPO_FL: [number, number, number][] = Array.from({ length: 46 }, (_, i) => [30 + ((i * 367) % 1880), 870 + ((i * 131) % 200), 1 + ((i * 7) % 5) / 6]);
const HIT = D(M.ress + 0.04);
const flor = (a: number) => {
  const sobe = Easing.out(Easing.cubic)(k01(a, C.flor + 0.15, M.vai + 0.2)), g = 0.04 + 0.96 * sobe, abre = Easing.out(Easing.back(1.4))(k01(a, HIT - 0.1, HIT + 0.45)), sol = suave(a, C.flor, HIT + 0.3), p = Math.max(0, a - HIT);
  const rompe = k01(a, C.flor + 0.1, C.flor + 0.5);
  return (
    <V>
      <Campo a={a} ceu="aurora" id="p7fl" sol={[1420, lerp(690, 340, sol)]} />
      {p > 0 && <g opacity={Math.min(1, p * 5)}>{Array.from({ length: 16 }, (_, i) => { const an = (i / 16) * 6.283 + a * 0.14; return <path key={i} d={`M960 560 L${960 + Math.cos(an - 0.06) * 1600} ${560 + s_(an - 0.06) * 1600} L${960 + Math.cos(an + 0.06) * 1600} ${560 + s_(an + 0.06) * 1600} Z`} fill="#ffe69a" opacity={0.5} />; })}<ellipse cx={960} cy={560} rx={420} ry={340} fill="#fff6cc" opacity={0.85} filter="url(#bri2)" /></g>}
      <g filter="url(#t2)">
        <Flores2 pts={CAMPO_FL.filter(([x]) => Math.abs(x - 960) > 260)} />
        <g transform="translate(960 900) scale(1.08)"><FlorNova g={g} abre={abre} a={a} /></g>
        <path d={`M760 930 Q800 860 870 ${884 - 26 * rompe} L925 908 Q960 ${930 - 30 * (1 - rompe)} 995 908 L1052 ${884 - 26 * rompe} Q1120 860 1160 930 Q960 978 760 930 Z`} fill="#a86b3c" stroke={L} strokeWidth={5} strokeLinejoin="round" />
        {[[-150, -8], [-90, 20], [80, 14], [150, -14]].map(([x, y], i) => <circle key={i} cx={960 + x * (0.6 + 0.5 * rompe)} cy={934 + y - 90 * s_(Math.PI * rompe)} r={13} fill="#8b5a35" stroke={L} strokeWidth={3.6} />)}
        <Pedra2 x={720} y={950} s={1.4} /><Pedra2 x={1210} y={962} s={1.1} />
        <Ov id="p7fo" a={a} k={2} x={340} y={1100} s={2.1} expr={p > 0 ? "feliz" : "doce"} vira={0.55} olho={[18, lerp(12, -12, sobe)]} incl={lerp(10, -4, sobe)} maoE={p > 0 ? [-60, -92] : [-64, -66]} maoD={[lerp(60, 104, abre), lerp(-70, -160, abre)]} pulo={p > 0 ? 26 * Math.abs(s_(p * 7)) * Math.exp(-2.2 * p) : 0} />
        {[0, 1, 2].map((i) => p > 0.05 ? <g key={i} transform={`translate(${[1330, 1600, 640][i] + 40 * s_(a * 2 + i * 2)} ${lerp(880, [520, 700, 420][i], c01(p * 1.4)) + 26 * s_(a * 3 + i)})`}><Borboleta a={a} k={i} cor={["#f2b934", "#7fb6d9", "#e2705a"][i]} s={1.1} /></g> : null)}
      </g>
      {p > 0 && <Impacto a={a} de={HIT} x={960} y={540} r={300} n={14} />}
      <Brilhos a={a} pts={p > 0 ? [[700, 420, 36], [1230, 470, 40], [760, 720, 26], [1180, 760, 24]] : [[960, 830 - 200 * sobe, 22]]} />
      <Placa x={960} y={150} w={1120} rot={-1.5} linhas={[["VAI *RESSUSCITAR*", 134]]} s={salta(a, HIT - 0.04, 0.26, 2)} />
      {a >= HIT && a < HIT + 0.12 && <rect x={-200} y={-200} width={2320} height={1480} fill="#fffbe8" opacity={0.55 * (1 - (a - HIT) / 0.12)} />}
    </V>
  );
};

// ---------------------------------------------------------------- F2a — o reencontro
const Petalas: React.FC<{ a: number; n?: number }> = ({ a, n = 26 }) => <g>{Array.from({ length: n }, (_, i) => { const y = ((i * 173 + a * (90 + (i % 5) * 18)) % 1150) - 40, x = ((i * 389) % 1980) - 30 + 40 * s_(a * 1.6 + i); return <path key={i} transform={`translate(${x} ${y}) rotate(${i * 47 + a * 60}) scale(${1 + (i % 3) * 0.3})`} d="M0 -12 Q12 -4 0 12 Q-12 -4 0 -12 Z" fill={["#f6a58e", "#fffaf0", "#f6d27a"][i % 3]} stroke={L} strokeWidth={2} />; })}</g>;
const corre = (a: number) => {
  const k = Easing.in(Easing.quad)(k01(a, C.corre, C.abraco)), x = lerp(210, 690, k), passo = s_(a * 17);
  return (
    <V>
      <Campo a={a} id="p7re" sol={[960, 250]} />
      <g filter="url(#t2)">
        <Flores2 pts={CAMPO_FL} />
        <Ps id="p7rj" {...JESUS2} a={a} k={3} x={1620} y={1060} s={2.15} expr="sorri" vira={-0.6} incl={-3} maoE={[-96, -190]} maoD={[60, -134]} />
        <Vo id="p7rv" a={a} x={1130} y={1060} s={2.15} expr="sorri" vira={-0.7} incl={-4 + s_(a * 3)} maoE={[-132, -232 + 6 * s_(a * 7)]} maoD={[112, -238 - 6 * s_(a * 7)]} />
        <Ov id="p7ro" a={a} k={1} x={x} y={1070} s={2.1} expr="ri" vira={0.8} olho={[18, -8]} passo={passo} rot={9} pulo={16 * Math.abs(passo)} maoE={[-20, -150 - 14 * passo]} maoD={[134, -150 + 14 * passo]} />
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={x - 190 - i * 70} cy={1058 - i * 8 - 10 * s_(a * 9 + i)} r={34 - i * 6} fill="#fbeed4" stroke={L} strokeWidth={3.4} opacity={0.85 - i * 0.18} />)}
      </g>
      <Petalas a={a} />
    </V>
  );
};
const abraco = (a: number) => {
  const [sx, sy] = amassa(a, [C.abraco + 0.04], 0.07, 0.36), ap = suave(a, C.abraco, C.abraco + 0.3), bal = 2.2 * s_(a * 2.6), mj = suave(a, M.senhor - 0.25, M.senhor + 0.25);
  return (
    <V>
      <Campo a={a} id="p7ab" sol={[380, 260]} />
      <ellipse cx={880} cy={560} rx={520} ry={470} fill="#fff1b8" opacity={0.85} filter="url(#bri2)" />
      <g filter="url(#t2)">
        <Flores2 pts={CAMPO_FL} />
        <g transform={`rotate(${bal} 880 1090) translate(880 1090) scale(${sx} ${sy}) translate(-880 -1090)`}>
          <Vo id="p7av" a={a} x={1010} y={1100} s={2.45} expr="sorri" vira={-0.7} incl={-13} maoE={[-30, -150]} maoD={[60, -140]} />
          <Braco7 de={[905, 640]} ate={[lerp(720, 540, ap), lerp(800, 850, ap)]} lado={-1} cor="#8fc0a9" s={2.3} curva={0.2} />
          <Ov id="p7ao2" a={a} k={1} x={735} y={1110} s={2.25} expr="ri" vira={0.55} incl={13} maoE={[-30, -108]} maoD={[132, -112]} />
        </g>
        <Ps id="p7aj" {...JESUS2} a={a} k={3} x={1545} y={1120} s={2.45} expr="sorri" vira={-0.65} incl={-6 + s_(a * 2)} maoE={[lerp(-66, -150, mj), lerp(-128, -184, mj)]} maoD={[58, -134]} />
      </g>
      {[0, 1, 2, 3, 4, 5].map((i) => { const t = C.abraco + 0.25 + i * 0.32, p = k01(a, t, t + 1.5); return p > 0 && p < 1 ? <g key={i} opacity={1 - p * p} transform={`translate(${[560, 1230, 700, 1120, 500, 1290][i] + 24 * s_(p * 6 + i)} ${520 - 300 * p})`}><Cor7 s={1.2 + (i % 3) * 0.4} cor={i % 2 ? "#f08a6e" : "#e2453a"} /></g> : null; })}
      <Petalas a={a} />
      <Brilhos a={a} pts={[[520, 230, 34], [1190, 160, 30], [360, 640, 24], [1800, 560, 28]]} />
    </V>
  );
};

// ---------------------------------------------------------------- F2b — "não te olhando de longe": o pensamento estoura
const longe = (a: number) => {
  const T = M.longe + 0.05, p = k01(a, T, T + 0.4), some = a >= T;
  return (
    <V>
      <Campo a={a} ceu="dia" id="p7lo" />
      <g filter="url(#t2)">
        <Flores2 pts={CAMPO_FL} />
        <Ov id="p7lo_o" a={a} k={1} x={480} y={1110} s={2.45} expr={some ? "feliz" : "doce"} vira={some ? 0 : 0.6} olho={some ? [0, 0] : [18, -20]} incl={some ? -2 : -9} maoE={[-64, -68]} maoD={some ? [44, -124] : [66, -80]} />
        {[[790, 610, 26], [920, 520, 40]].map(([x, y, r], i) => !some && <circle key={i} cx={x} cy={y} r={r} fill="#fffdf6" stroke={L} strokeWidth={5} />)}
        {!some && <g transform={`translate(1270 ${370 + 8 * s_(a * 2.4)})`}>
          <g transform="scale(3.4)"><Nuvem2 x={0} y={0} sw={5} cor="#fffdf6" /></g>
          <clipPath id="p7nv"><rect x={-200} y={-240} width={400} height={286} /></clipPath>
          <g clipPath="url(#p7nv)"><Vo id="p7lv" a={a} x={0} y={258} s={1.16} expr="sorri" maoD={[92, -270 + 14 * s_(a * 11)]} maoE={[-60, -140]} /></g>
          <path d="M-190 46 C-140 14 -96 62 -50 36 C-6 68 44 20 90 46 C140 20 190 40 196 66 C120 96 -120 100 -190 46 Z" fill="#fffdf6" stroke={L} strokeWidth={5} />
        </g>}
      </g>
      {some && p < 1 && Array.from({ length: 16 }, (_, i) => { const g = (i / 16) * 6.283, r = 120 + 380 * p; return <circle key={i} cx={1270 + Math.cos(g) * r} cy={370 + s_(g) * r * 0.7} r={(34 - (i % 3) * 9) * (1 - p)} fill="#fffdf6" stroke={L} strokeWidth={4} />; })}
      {some && <Impacto a={a} de={T} x={1270} y={370} r={220} n={12} />}
      {some && [0, 1, 2, 3, 4].map((i) => { const q = Easing.inOut(Easing.quad)(k01(a, T + i * 0.04, T + 0.45 + i * 0.04)); return <g key={i} transform={`translate(${lerp(1270 + (i - 2) * 110, 760 + i * 90, q)} ${lerp(370, 500 + (i % 2) * 90, q) - 160 * s_(Math.PI * q)})`}><Cor7 s={1.1 + (i % 2) * 0.5} /></g>; })}
      <Petalas a={a} n={14} />
    </V>
  );
};

// ---------------------------------------------------------------- F2c — A MESA DO REINO (imagem final)
const reino = (a: number) => {
  const t = a - C.mesa, encosta = suave(a, M.sentado + 0.2, M.lado + 0.15), serve = suave(a, C.mesa + 0.2, C.mesa + 1.1), bal = s_(a * 2);
  return (
    <V>
      <Campo a={a} id="p7me" sol={[880, 200]} />
      <g filter="url(#t2)">
        {/* patriarcas na outra ponta do jardim */}
        <Ps id="p7ma" {...ABRAAO2} a={a} k={2} x={165} y={720} s={1.3} expr="sorri" vira={0.5} maoD={[96, -220 + 5 * bal]} objD={<g transform="translate(14 14)"><Taca7 s={0.55} /></g>} />
        <Ps id="p7mc" {...JACO_PRE} a={a} k={3} x={590} y={690} s={1.22} expr="sorri" vira={0.3} maoE={[-70, -170]} maoD={[70, -170 + 4 * bal]} />
        <Ps id="p7mi" {...ISAQUE7} a={a} k={5} x={1345} y={700} s={1.26} expr="sorri" vira={-0.3} maoE={[-96, -214 - 5 * bal]} maoD={[50, -150]} objE={<g transform="translate(-12 14)"><Taca7 s={0.55} /></g>} />
        <path d="M-60 520 L1980 520 L1980 620 L-60 620 Z" fill="#fffdf6" stroke={L} strokeWidth={3.6} /><path d="M-60 596 L1980 596" stroke="#edbd4f" strokeWidth={9} />
        {[60, 330, 470, 730, 1180, 1420, 1840].map((x, i) => <g key={x} transform={`translate(${x} 522)`}>{i % 3 === 0 ? <Uvas7 s={0.45} /> : i % 3 === 1 ? <CestaPao s={0.42} /> : <Jarro7 s={0.45} />}</g>)}
        {/* oliveiras com luz */}
        <g transform="translate(1075 1110) scale(1.72)"><CadeiraVazia luz={0.55 + 0.1 * bal} /></g>
        <Ov id="p7mo" a={a} k={1} x={705} y={955} s={2.15} expr={encosta > 0.5 ? "ri" : "feliz"} vira={0.45} incl={lerp(0, 7, encosta)} maoE={[-62, -122]} maoD={[62, -122]} />
        <Mae id="p7mm" a={a} x={370} y={1105} s={2.1} expr="sorri" vira={0.7} incl={5 + bal} maoE={[-60, -150]} maoD={[76, -168]} />
        <g transform={`translate(1075 1120) rotate(${lerp(0, -7, encosta)}) translate(-1075 -1120)`}>
          <Vo id="p7mv" a={a} x={1065} y={1120} s={2.05} expr="sorri" vira={-0.45} incl={lerp(0, -12, encosta)} maoE={[-84, -160]} maoD={[50, -150]} />
        </g>
        <Ps id="p7mj" {...JESUS2} a={a} k={3} x={1595} y={1120} s={2.4} expr="sorri" vira={-0.6} incl={-5 + bal} maoE={[lerp(-80, -136, serve), lerp(-230, -192, serve)]} maoD={[60, -134]} objE={<g transform="translate(-6 0) scale(1.25)"><Pao2 /></g>} />
        <MesaReino y0={775} />
        <g transform="translate(130 790)"><Jarro7 s={0.9} /></g><g transform="translate(320 794)"><Uvas7 s={0.9} /></g><g transform="translate(520 790)"><Taca7 /></g>
        <g transform="translate(720 790)"><CestaPao s={0.85} /></g><g transform="translate(905 790)"><Taca7 s={0.95} /></g>
        <g transform="translate(1100 796)">{[-70, -30, 12, 52, 82].map((x, i) => <g key={i} transform={`translate(${x} ${-44 - (i % 2) * 26})`}><Margarida s={0.85} rot={(i - 2) * 16} /></g>)}<path d="M-54 -36 L64 -36 L44 14 L-34 14 Z" fill="#7fa3c4" stroke={L} strokeWidth={4.5} strokeLinejoin="round" /></g>
        <g transform="translate(1270 790)"><Taca7 /></g><g transform="translate(1420 794)"><Uvas7 s={0.75} /></g><g transform="translate(1790 792)"><CestaPao s={0.8} /></g>
      </g>
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${[650, 1360, 1000][i] + 60 * s_(a * 1.3 + i * 2)} ${[190, 250, 140][i] + 30 * s_(a * 2.1 + i)})`}><Borboleta a={a} k={i} cor={["#f2b934", "#7fb6d9", "#e2705a"][i]} s={0.7} /></g>)}
      <g filter="url(#t2)"><Passaros2 pts={[[420 + t * 40, 170, 1.2], [490 + t * 40, 130, 0.9], [350 + t * 40, 120, 0.8]]} /></g>
      <Petalas a={a} n={18} />
      {[0, 1].map((i) => { const p = k01(a, M.lado + i * 0.25, M.lado + 1.3 + i * 0.25); return p > 0 && p < 1 ? <g key={i} opacity={1 - p * p} transform={`translate(${860 + i * 70} ${360 - 180 * p})`}><Cor7 s={1.3} /></g> : null; })}
      <Brilhos a={a} pts={[[1230, 380, 28], [620, 330, 24], [1010, 250, 20]]} />
      {ET("MT 8:11", C.mesa + 0.35, 1700, 120, 76, 3)}
    </V>
  );
};

// ---------------------------------------------------------------- F3 — manda pra quem guarda um lugar
const manda = (a: number) => {
  const toca = M.manda + 0.2, sai = toca + 0.14, chega = M.lugar + 0.1, k = Easing.inOut(Easing.sin)(k01(a, sai, chega)), p = a >= chega;
  const pos = (q: number): [number, number] => [lerp(560, 1335, q), lerp(770, 735, q) - 340 * s_(Math.PI * q)];
  const [x, y] = pos(k), [x2, y2] = pos(Math.min(1, k + 0.02)), [x1, y1] = pos(Math.max(0, k - 0.02));
  const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, rec = suave(a, chega - 0.4, chega);
  return (
    <V>
      <Cozinha a={a} retrato gel={false} luz={0.22} />
      <g filter="url(#t2)">
        <g transform="translate(960 950) scale(1.3)"><CadeiraVazia luz={p ? 0.5 : 0.2} /></g>
        <Mae id="p7zm" a={a} x={1560} y={1170} s={2.2} expr={p ? "sorri" : a > sai ? "espanto" : "calmo"} vira={-0.7} incl={p ? -8 : -3} maoE={[lerp(-66, -112, rec), lerp(-128, -186, rec)]} maoD={p ? [-20, -188] : [60, -130]} />
        <Ov id="p7zo" a={a} k={1} x={350} y={1190} s={2.6} expr={a > sai ? "ri" : "doce"} vira={a > sai + 0.2 ? 0.6 : 0.3} olho={a > sai ? [18, -12] : [10, 14]} incl={a > sai ? -4 : 7} maoE={[14, -112]} maoD={[a > toca - 0.12 && a < sai ? 76 : 104, -150]} />
        <g transform="translate(478 830) rotate(-6)"><Celular7 toque={k01(a, toca, toca + 0.4)} /></g>
        <circle cx={424} cy={872} r={30} fill={MASC.casco} stroke={L} strokeWidth={5} />
      </g>
      <Mesa x0={720} x1={1180} y0={880} alt={110} />
      <g filter="url(#t2)"><g transform="translate(850 884)"><XicaraVirada s={1} /></g><g transform="translate(1070 786) scale(0.7)"><FotoVo id="p7z" w={180} h={216} pe /></g></g>
      {a > sai && Array.from({ length: 16 }, (_, i) => { const q = (i / 16) * k; const [u, v] = pos(q); return q < k - 0.07 ? <circle key={i} cx={u} cy={v} r={8} fill="#fffaf0" stroke={L} strokeWidth={3} /> : null; })}
      {a > sai && <g filter="url(#t2)" transform={`translate(${x} ${y - (p ? 8 * s_(a * 4) : 0)})`}><AviaoCoracao s={p ? 1.05 : 0.6 + 0.6 * s_(Math.PI * k) + 0.45 * k} rot={p ? -8 : ang} /></g>}
      {p && <Impacto a={a} de={chega} x={1335} y={735} r={130} n={10} />}
      {p && [0, 1, 2, 3].map((i) => { const q = k01(a, chega + i * 0.12, chega + 1.2 + i * 0.12); return q > 0 && q < 1 ? <g key={i} opacity={1 - q * q} transform={`translate(${1250 + i * 70 + 20 * s_(q * 7 + i)} ${640 - 220 * q})`}><Cor7 s={1 + (i % 2) * 0.4} /></g> : null; })}
      <Placa x={960} y={204} w={1040} rot={-1.5} linhas={[["MANDA PRA QUEM", 98], ["*GUARDA UM LUGAR*", 118]]} s={salta(a, M.guarda - 0.1, 0.26, 1.8)} />
    </V>
  );
};

export const PLANOS_7: Plano[] = [
  { de: INI.final, virada: true, cam: push(1.0, 1.07, 960, 540, 1010, 570), cena: cadeira },
  { de: C.paulo, cam: push(1.0, 1.05, 960, 540, 960, 590), cena: paulo1 },
  { de: C.perg, cam: push(1.0, 1.06, 960, 540, 900, 560), cena: perg },
  { de: C.rolo, cam: push(1.02, 1.07, 960, 560, 960, 620), cena: rolo },
  { de: C.flor, cam: push(1.0, 1.06, 960, 540, 960, 520), tremor: (a) => tremor(a, [HIT], 9, 0.3), cena: flor },
  { de: C.corre, cam: push(1.0, 1.05, 960, 540, 940, 580), cena: corre },
  { de: C.abraco, cam: push(1.02, 1.1, 960, 560, 900, 580), cena: abraco },
  { de: C.longe, cam: push(1.0, 1.05, 960, 540, 880, 560), cena: longe },
  { de: C.mesa, cam: push(1.07, 1.0, 960, 600, 960, 540), cena: reino },
  { de: C.cel, cam: push(1.0, 1.05, 960, 540, 980, 560), cena: manda },
];
export const APOIO_7: Ap[] = [
  { t: INI.final + 0.1, txt: "A CADEIRA QUE *FICOU VAZIA*" },
  { t: M.paulo - 0.05, txt: "PAULO ESCREVEU PRA *CONSOLAR*" },
  { t: M.quem - 0.05, txt: "MORREU EM CRISTO? *NÃO É O FIM*" },
  { t: M.junto - 0.6, txt: "JUNTOS COM O SENHOR *PRA SEMPRE*" },
  { t: M.nao2 - 0.05, txt: "LONGE, *NUNCA MAIS*" },
  { t: M.sentado - 0.05, txt: "NA MESA DO REINO, *DO TEU LADO*" },
  { t: M.manda - 0.05, txt: "ENVIA ESSE VÍDEO COM *CARINHO*" },
];
export const SFX_7: Sfx[] = [
  { t: INI.final, sfx: "pagina", forca: 0.4 }, { t: M.vazia + 0.35, sfx: "ding", forca: 0.3 },
  { t: C.paulo, sfx: "whoosh", forca: 0.3 }, { t: C.perg + 0.15, sfx: "marca_texto", forca: 0.35 }, { t: M.esp, sfx: "coral_brilho", forca: 0.3 },
  { t: C.flor + 0.1, sfx: "passaros", forca: 0.35 }, { t: HIT, sfx: "impacto_luz", forca: 0.55 }, { t: HIT, sfx: "coral_brilho", forca: 0.45 },
  { t: C.corre, sfx: "corrida", forca: 0.3 }, { t: C.abraco + 0.04, sfx: "abraco", forca: 0.55 }, { t: M.longe + 0.05, sfx: "pop", forca: 0.45 },
  { t: C.mesa, sfx: "sinos_alegria", forca: 0.35 }, { t: M.lado, sfx: "tilintar", forca: 0.35 },
  { t: M.manda + 0.2, sfx: "pop", forca: 0.35 }, { t: M.manda + 0.34, sfx: "whoosh", forca: 0.4 }, { t: M.lugar + 0.1, sfx: "ding", forca: 0.45 },
];
