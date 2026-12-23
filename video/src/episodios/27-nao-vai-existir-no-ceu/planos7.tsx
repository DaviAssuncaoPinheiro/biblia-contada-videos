// Ep. 27 — PARTE 7 (final, F1–F3): três cartões que viram (festa, Deus, perto), o abraço do "já pagou" e o casal no sofá; a aliança voa e emenda no quadro 0.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { JESUS2, PELE } from "../../estilo/v2/pessoa2";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Ceu2, Flores2, Morro2, Nuvem2, Sol2, Tufos } from "../../estilo/v2/cenario2";
import { Sofa } from "../17-como-vencer-a-tentacao/elenco2";
import { Celular6 } from "../22-oferta-que-deus-recusa/elenco6";
import { Pipoca5, Pipoquinha } from "../25-quem-ja-morreu/elenco5";
import { AviaoCoracao } from "../25-quem-ja-morreu/elenco7";
import { Brilhos } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, V, w } from "./comum";
import { Alianca, Beto, Campo27, Carla, Cartao27, CidadeLuz, JOAO, Lia, Mesa, Nair, Placa, Praia27, Raios27, Ze } from "./kit27";
import { Bandeirinhas7, Banquete7, Braco7, CaixaVaso, Coracao7, Flor7, Petalas7, Pincel7, Regador7, Sala7 } from "./elenco7";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  cas: w("F1", "casamento"), pq1: w("F1", "porque", 1), n2: w("F1", "Não", 2), igr: w("F1", "igreja"), pq2: w("F1", "porque", 2), n3: w("F1", "Não", 3), mar: w("F1", "mar"), pq3: w("F1", "porque", 3),
  verg: w("F2", "vergonha"), jesus: w("F2", "Jesus"), pagou: w("F2", "pagou"), manda: w("F3", "manda"), casado: w("F3", "casado"), e: w("F3", "e", 2), ve: w("F3", "vê"), reac: w("F3", "reação"),
};
const C = {
  a1: INI.final, b1: D(M.pq1 - 0.06), a2: D(M.n2 - 0.06), b2: D(M.pq2 - 0.06), a3: D(M.n3 - 0.06), b3: D(M.pq3 - 0.06),
  f2: D(w("F2", "E") - 0.06), abr: D(w("F2", "porque") - 0.06), f3: D(w("F3", "Agora") - 0.06), reac: D(M.e - 0.06),
};
const FIM = 158.015;

// ------------------------------------------------------------------ F1a: o cartão do item; a ovelha risca o X com um pincelão
const CX = 610, CY = 525, CS = 1.9;
const cartao = (n: 0 | 1 | 2, a: number, t0: number, tX: number, vira: number) => {
  const cai = salta(a, t0, 0.3, 1.4), r = k01(a, tX - 0.08, tX + 0.34), f = Easing.in(Easing.quad)(k01(a, vira - 0.14, vira));
  const p = (dx: number, dy: number): [number, number] => [CX + dx * CS, CY + dy * CS];
  const k1 = Math.min(1, r * 2), k2 = Math.max(0, r * 2 - 1);
  const ponta: [number, number] = r <= 0 ? p(-112, -108) : r < 0.5 ? p(-112 + 224 * k1, -108 + 264 * k1) : p(112 - 224 * k2, -108 + 264 * k2);
  const larga = suave(a, tX + 0.36, tX + 0.55), fim: [number, number] = [lerp(ponta[0], 900, larga), lerp(ponta[1], 930, larga)];
  const OX = 1440, OY = 1070, OS = 2.4, mao: [number, number] = [-150 + 20 * k2, -118 + 40 * (k1 - k2)];
  const casco: [number, number] = [OX + mao[0] * OS * 0.98, OY + mao[1] * OS];
  const pronto = a > tX + 0.4, pula = pronto ? abs(s_((a - tX - 0.4) * 8)) * 26 * Math.exp(-3 * (a - tX - 0.4)) : 0;
  return <V>
    <Campo27 id={`p7c${n}`} />
    <g transform={`translate(${CX} ${CY})`}><Raios27 a={a} r={640} op={0.4} /></g>
    <g filter="url(#t2)">
      <ellipse cx={CX} cy={925} rx={300 * (1 - f)} ry={24} fill={L} opacity={0.18} />
      <g transform={`translate(${CX} ${CY - 500 * (1 - cai) + 5 * s_(a * 3)}) scale(${1 - 0.96 * f} ${1 + 0.08 * f})`}><Cartao27 n={n} s={CS} riscado={r} rot={-2 + 3 * pulso(a, [tX + 0.3], 6) * s_(a * 40)} /></g>
      <Ov id={`p7oc${n}`} a={a} k={1} x={OX} y={OY - pula} s={OS} expr={pronto ? "ri" : r > 0 ? "firme" : "feliz"} vira={pronto ? -0.2 : -0.85} olho={[-18, -6]} incl={-6 + 5 * (k1 - k2)} maoE={mao} maoD={pronto ? [120, -190] : [66, -72]} />
      {f < 0.7 && <Pincel7 de={casco} ate={fim} />}
      <circle cx={casco[0]} cy={casco[1]} r={28} fill={MASC.casco} stroke={L} strokeWidth={6} />
    </g>
    {r > 0 && r < 1 && [0, 1, 2].map((i) => <circle key={i} cx={ponta[0] - 40 + i * 36} cy={ponta[1] + 36 + ((a * 260 + i * 40) % 90)} r={9} fill="#d8392b" stroke={L} strokeWidth={3} />)}
  </V>;
};
/** o cartão vira e abre: a imagem cresce de dentro do retângulo do cartão até a tela toda */
const Abre: React.FC<{ a: number; t: number; id: string; n: number; children: React.ReactNode }> = ({ a, t, id, n, children }) => {
  const k = Easing.out(Easing.cubic)(k01(a, t, t + 0.34));
  if (k >= 1) return <V>{children}</V>;
  const wd = lerp(30, 2200, k), h = lerp(820, 1400, k), x = lerp(CX, 960, k) - wd / 2, y = lerp(CY, 540, k) - h / 2;
  return <V>
    <Campo27 id={`p7v${n}`} />
    <clipPath id={id}><rect x={x} y={y} width={wd} height={h} rx={40 * (1 - k)} /></clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
    <rect x={x} y={y} width={wd} height={h} rx={40 * (1 - k)} fill="none" stroke="#fffaf0" strokeWidth={26} /><rect x={x - 15} y={y - 15} width={wd + 30} height={h + 30} rx={50 * (1 - k)} fill="none" stroke={L} strokeWidth={7} />
  </V>;
};

// ------------------------------------------------------------------ F1b: a mesa da festa, Zé e Nair rindo juntos
const festa = (a: number) => {
  const ri = 5 * s_(a * 9), t = C.b1;
  return <Abre a={a} t={t} id="p7ab1" n={1}>
    <Ceu2 tipo="gloria" id="p7g1" />
    <g transform="translate(900 520)"><Raios27 a={a} r={1300} op={0.45} /></g>
    <Nuvem2 x={260} y={260} s={1} /><Nuvem2 x={1650} y={300} s={0.9} />
    <Morro2 id="p7m1" longe d="M-200 720 Q400 580 1000 690 T2200 640 L2200 1300 L-200 1300 Z" cor="#c9dcae" />
    <g filter="url(#t2)">
      <Bandeirinhas7 a={a} x0={-60} x1={640} y={70} cai={90} n={8} /><Bandeirinhas7 a={a} x0={1280} x1={1990} y={70} cai={90} n={8} seed={2} />
      <Carla id="p7ca1" a={a} k={5} x={545} y={990} s={1.75} expr="sorri" vira={0.5} maoE={[-70, -200]} maoD={[60, -150]} />
      <Beto id="p7be1" a={a} k={6} x={1310} y={990} s={1.8} expr="sorri" vira={-0.5} maoE={[-60, -150]} maoD={[80, -236 + ri]} />
      <Ze id="p7ze1" a={a} k={3} x={790} y={1175 + ri * 0.6} s={2.35} expr="sorri" vira={0.55} incl={7 + 2 * s_(a * 6)} maoE={[-70, -140]} maoD={[62, -168]} />
      <Nair id="p7na1" a={a} k={4} x={1070} y={1175 - ri * 0.6} s={2.35} expr="sorri" vira={-0.55} incl={-7 - 2 * s_(a * 6)} maoE={[-58, -168]} maoD={[70, -140]} />
      <Ps id="p7j1" a={a} k={7} x={1600} y={1110} s={2.4} {...JESUS2} expr="sorri" vira={-0.6} incl={-5} maoE={[-108, -200 + 4 * s_(a * 3)]} maoD={[62, -140]} />
      <Mesa x0={-40} x1={1960} y0={820} alt={240} />
      <Banquete7 y={822} a={a} />
      <Ov id="p7ob1" a={a} k={2} x={260} y={1140} s={2.3} pulo={16 * abs(s_(a * 7))} expr="ri" vira={0.6} incl={4 * s_(a * 6)} maoE={[-130, -180]} maoD={[118, -168 + ri]} />
      <g transform={`translate(532 ${753 - 38 * abs(s_(a * 7)) + ri * 2.3}) rotate(14)`}><path d="M-30 -60 L30 -60 Q28 -8 0 -8 Q-28 -8 -30 -60 Z M0 -8 L0 22 M-20 22 L20 22" fill="#f2c94c" stroke={L} strokeWidth={6} strokeLinejoin="round" /></g>
      <circle cx={531} cy={753 - 38 * abs(s_(a * 7)) + ri * 2.3} r={24} fill={MASC.casco} stroke={L} strokeWidth={5} />
    </g>
    {[0, 1, 2].map((i) => { const q = ((a - t) * 0.7 + i / 3) % 1; return <g key={i} opacity={Math.min(1, 3 - 3 * q)}><Coracao7 x={930 + (i - 1) * 46 + 18 * s_(a * 5 + i)} y={520 - 180 * q} s={1.3 - i * 0.2} rot={(i - 1) * 14} /></g>; })}
    <Petalas7 a={a} n={14} />
    <Placa x={960} y={136} w={560} linhas={[["*FESTA*", 160]]} s={salta(a, t + 0.18, 0.28)} />
  </Abre>;
};

// ------------------------------------------------------------------ F1d: a cidade cheia de luz, todo mundo, a ovelha de braços abertos
const cidade = (a: number) => {
  const t = C.b2, abre = salta(a, t + 0.1, 0.45, 1.3), sobe = (i: number) => -224 - 8 * s_(a * 5 + i);
  return <Abre a={a} t={t} id="p7ab2" n={2}>
    <Ceu2 tipo="gloria" id="p7g2" />
    <g transform="translate(960 330)"><Raios27 a={a} r={1700} op={0.65} /></g>
    <ellipse cx={960} cy={300} rx={760} ry={520} fill="#fffdf0" opacity={0.8 + 0.15 * s_(a * 3)} filter="url(#bri2)" />
    <g filter="url(#t2)"><g transform="translate(960 760)"><CidadeLuz s={1.14} a={a} /></g></g>
    <path d="M-200 750 L2120 750 L2120 1300 L-200 1300 Z" fill="#f6dc8e" stroke={L} strokeWidth={5} />
    <path d="M870 752 L1050 752 L1560 1300 L360 1300 Z" fill="#fff0c0" />
    <path d="M-200 840 L2120 840 M-200 960 L2120 960 M640 750 L120 1300 M1280 750 L1800 1300" stroke={L} strokeWidth={3} opacity={0.22} />
    <g filter="url(#t2)">
      <Ze id="p7ze2" a={a} k={3} x={130} y={960} s={1.55} expr="sorri" vira={0.4} maoE={[-84, sobe(0)]} maoD={[58, -140]} />
      <Nair id="p7na2" a={a} k={4} x={300} y={955} s={1.55} expr="sorri" vira={0.4} maoE={[-58, -140]} maoD={[84, sobe(1)]} />
      <Carla id="p7ca2" a={a} k={5} x={480} y={945} s={1.55} expr="sorri" vira={0.4} maoE={[-86, sobe(2)]} maoD={[86, sobe(3)]} />
      <Beto id="p7be2" a={a} k={6} x={1140} y={945} s={1.55} expr="sorri" vira={-0.2} maoE={[-86, sobe(4)]} maoD={[86, sobe(5)]} />
      <Lia id="p7li2" a={a} k={7} x={1310} y={955} s={1.6} expr="sorri" vira={-0.3} maoE={[-84, sobe(6)]} maoD={[58, -140]} />
      <Ps id="p7jo2" a={a} k={8} x={1470} y={965} s={1.55} {...JOAO} expr="sorri" vira={-0.4} maoE={[-58, -140]} maoD={[84, sobe(7)]} />
      <Ps id="p7j2" a={a} k={9} x={1710} y={1100} s={2.3} {...JESUS2} expr="sorri" vira={-0.6} incl={-6} maoE={[-116, -176]} maoD={[100, -160]} />
      <Ov id="p7ob2" a={a} k={2} x={790} y={1110} s={2.6} ss={[1, 1 + 0.02 * s_(a * 8)]} expr="ri" vira={0} incl={3 * s_(a * 4)} orelha={0.4} maoE={[lerp(-60, -168, abre), lerp(-90, -196, abre)]} maoD={[lerp(60, 168, abre), lerp(-90, -196, abre)]} />
    </g>
    <Brilhos a={a} pts={[[180, 420, 30], [640, 340, 22], [1330, 380, 26], [1750, 300, 34], [1840, 640, 20]]} />
    <Placa x={960} y={160} w={520} linhas={[["*DEUS*", 170]]} s={salta(a, t + 0.18, 0.28)} />
  </Abre>;
};

// ------------------------------------------------------------------ F1f: o caminho seco; João abraçado com os amigos
const AMIGO = { tunica: "#c98a5a", faixa: "#775638", cabeca: "turbante" as const, cabecaCor: "#f3e6c8", barba: "curta" as const, barbaCor: "#3a2a22", pele: PELE.morena };
const AMIGA = { mulher: true, tunica: "#8fb0a6", faixa: "#f0c768", cabeca: "veu" as const, cabecaCor: "#e2705a", cabecaCor2: "#b8432e", pele: PELE.media };
const perto = (a: number) => {
  const t = C.b3, ap = Easing.out(Easing.back(1.6))(k01(a, t + 0.08, t + 0.46)), bal = 2 * s_((a - t) * 4.4);
  const S = 2.5, Y = 1235, xj = 960, xe = lerp(360, 690, ap), xd = lerp(1560, 1232, ap);
  const sh = (x: number, l: number): [number, number] => [x + l * 46 * S, Y - 218 * S];
  return <Abre a={a} t={t} id="p7ab3" n={3}>
    <Praia27 id="p7pr" a={a} recua={1} />
    <ellipse cx={960} cy={480} rx={600} ry={360} fill="#fff6c8" opacity={0.85} filter="url(#bri2)" />
    <g filter="url(#t2)">
      {[-1, 1].map((l) => <path key={l} d={`M${960 + l * 1100} 500 L${960 + l * 660} 500 Q${960 + l * 600} 620 ${960 + l * 760} 720 T${960 + l * 700} 1200 L${960 + l * 1100} 1200 Z`} fill="#7cc0d8" stroke={L} strokeWidth={5} strokeLinejoin="round" />)}
      {[[520, 930], [1420, 960], [1550, 840], [420, 1040]].map(([x, y], i) => <Flor7 key={i} x={x} y={y} s={salta(a, t + 0.25 + i * 0.08, 0.3, 2.4) * 1.6} cor={["#e2705a", "#fffaf0", "#f2a7a0"][i % 3]} rot={5 * s_(a * 3 + i)} />)}
      <g transform={`rotate(${bal * 0.6} 960 ${Y})`}>
        <Ps id="p7am1" a={a} k={5} x={xe} y={Y} s={S} {...AMIGO} expr="sorri" vira={0.7} incl={9} maoE={[-70, -140]} maoD={[50, -120]} />
        <Ps id="p7am2" a={a} k={6} x={xd} y={Y} s={S} {...AMIGA} expr="sorri" vira={-0.7} incl={-9} maoE={[-50, -120]} maoD={[70, -140]} />
        <Ps id="p7jo3" a={a} k={4} x={xj} y={Y} s={S} {...JOAO} expr="sorri" vira={0.1} incl={-6 - bal} maoE={[-80, -150]} maoD={[80, -150]} lagrima={0.5 * suave(a, t + 0.5, t + 1.1)} />
        <Braco7 de={sh(xe, 1)} ate={[lerp(xe + 190, 985, ap), Y - 168 * S]} l={1} cor={AMIGO.tunica} pele={AMIGO.pele} larg={1.9} />
        <Braco7 de={sh(xd, -1)} ate={[lerp(xd - 190, 935, ap), Y - 122 * S]} l={-1} cor={AMIGA.tunica} pele={AMIGA.pele} larg={1.9} />
      </g>
      <Ov id="p7ob3" a={a} k={2} x={270} y={1100} s={2.25} pulo={60 * abs(s_((a - t) * 6))} expr="ri" vira={0.6} incl={6 * s_(a * 6)} orelha={0.6 * abs(s_((a - t) * 6))} passo={0.6 * s_((a - t) * 12)} maoE={[-140, -200]} maoD={[140, -210]} />
    </g>
    <Brilhos a={a} pts={[[560, 420, 24], [1440, 400, 28], [1760, 640, 20]]} />
    {[0, 1, 2].map((i) => <Coracao7 key={i} x={[680, 1300, 1420][i] + 10 * s_(a * 4 + i)} y={[440, 420, 560][i] - 90 * (a - t)} s={salta(a, t + 0.4 + i * 0.15, 0.25, 2.2) * 1.5} rot={i % 2 ? 14 : -14} />)}
    <Placa x={960} y={140} w={600} linhas={[["*PERTO*", 160]]} s={salta(a, t + 0.2, 0.28)} />
  </Abre>;
};

// ------------------------------------------------------------------ F2a: "não vai ter vergonha": Lia levanta a cabeça, a caixinha vira vaso
const Jardim: React.FC<{ id: string; a: number }> = ({ id, a }) => <g>
  <Ceu2 id={id} /><rect x={-300} y={-300} width={2520} height={1500} fill="#ffd9a0" opacity={0.3} />
  <Sol2 x={300} y={230} r={84} halo={1.3} /><Nuvem2 x={760 + 10 * s_(a * 0.5)} y={190} s={0.9} /><Nuvem2 x={1720} y={170} s={1} />
  <Morro2 id={`${id}a`} longe d="M-200 650 Q400 500 1000 620 T2200 560 L2200 1300 L-200 1300 Z" cor="#d6dca0" />
  <g filter="url(#t2)">{[[120, 800, 1], [1820, 780, 1.1]].map(([x, y, s], i) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-22 40 L-14 -190 L18 -190 L28 40 Z" fill="#a37450" stroke={L} strokeWidth={5} />{[[-80, -240, 90], [20, -300, 110], [96, -230, 84], [6, -210, 90]].map(([cx, cy, r], j) => <circle key={j} cx={cx} cy={cy + 3 * s_(a * 2 + i + j)} r={r} fill={j % 2 ? "#f2a7a0" : "#f6bcb4"} stroke={L} strokeWidth={5} />)}</g>)}</g>
  <Morro2 id={`${id}b`} d="M-200 800 Q500 730 1100 800 T2200 770 L2200 1300 L-200 1300 Z" cor="#a9c77f" />
  <Tufos pts={[[90, 930], [820, 870], [1240, 930], [1800, 900]]} /><Flores2 pts={[[140, 1010], [900, 960], [1240, 1040], [1700, 990], [1860, 1050]]} />
</g>;
const vergonha = (a: number) => {
  const sobe = suave(a, M.verg - 0.35, M.verg + 0.25), flor = k01(a, M.verg - 0.15, M.verg + 0.75), rega = suave(a, C.f2 + 0.05, C.f2 + 0.35);
  const LX = 1040, LY = 985, S = 2.4;
  return <V>
    <Jardim id="p7g4" a={a} />
    <ellipse cx={1240} cy={430} rx={520} ry={420} fill="#fff1b8" opacity={0.4 + 0.45 * sobe} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ps id="p7j4" a={a} k={9} x={1470} y={LY + 20} s={2.45} {...JESUS2} expr="sorri" vira={-0.7} incl={-7} maoE={[-118, -216]} maoD={[62, -132]} />
      <Lia id="p7li4" a={a} k={7} x={LX} y={LY} s={S} expr={sobe < 0.35 ? "triste" : sobe < 0.8 ? "calmo" : "sorri"} vira={lerp(-0.45, 0.55, sobe)} incl={lerp(-15, 4, sobe)} maoE={[-46, -130]} maoD={[46, -130]} lagrima={0.6 * (1 - sobe * 0.6)} />
      <Braco7 de={[1470 - 46 * 2.45, LY + 20 - 222 * 2.45]} ate={[lerp(1210, 1158, sobe), lerp(450, 397, sobe)]} l={-1} larg={1.7} marca />
      <ellipse cx={610} cy={1012} rx={170} ry={18} fill={L} opacity={0.18} />
      <path d="M492 890 L728 890 L748 1008 Q610 1030 472 1008 Z" fill="#a37450" stroke={L} strokeWidth={5} strokeLinejoin="round" /><ellipse cx={610} cy={890} rx={118} ry={17} fill="#e0b784" stroke={L} strokeWidth={5} /><path d="M520 920 L516 990 M690 916 L698 992" stroke={L} strokeWidth={3} opacity={0.4} />
      <g transform="translate(610 890)"><CaixaVaso a={a} k={flor} s={1.35} /></g>
      <Ov id="p7ob4" a={a} k={1} x={235} y={990} s={2.2} expr={flor > 0.6 ? "ri" : "doce"} vira={0.8} incl={8} maoE={[-70, -92]} maoD={[100, -128]} />
      <g transform={`translate(${235 + 102 * 2.2} ${990 - 128 * 2.2}) rotate(${22 * rega}) scale(1.35)`}><Regador7 a={a} agua={rega} /></g>
      <circle cx={235 + 100 * 2.2} cy={990 - 130 * 2.2} r={24} fill={MASC.casco} stroke={L} strokeWidth={5} />
    </g>
    <Brilhos a={a} pts={[[470, 540, 26], [760, 500, 20], [760, 760, 18]]} />
  </V>;
};

// ------------------------------------------------------------------ F2b: O ABRAÇO ("porque Jesus já pagou")
const abraco = (a: number) => {
  const t = C.abr, u = a - t, ap = Easing.out(Easing.back(1.5))(k01(a, t, t + 0.55)), bal = 1.6 * s_(u * 2.8), luz = suave(a, M.pagou - 0.1, M.pagou + 0.25);
  const S = 2.75, Y = 1302, jx = lerp(1270, 1140, ap), lx = lerp(750, 850, ap);
  return <V>
    <Jardim id="p7g5" a={a} />
    <g transform="translate(990 560)">{Array.from({ length: 18 }, (_, i) => { const g = (i / 18) * Math.PI * 2 + u * 0.12; return <path key={i} d={`M0 0 L${1600 * Math.cos(g - 0.07)} ${1600 * s_(g - 0.07)} L${1600 * Math.cos(g + 0.07)} ${1600 * s_(g + 0.07)} Z`} fill="#fff6d0" opacity={0.28 + 0.24 * luz} />; })}</g>
    <ellipse cx={990} cy={580} rx={600} ry={540} fill="#fff6c8" opacity={0.75 + 0.25 * luz} filter="url(#bri2)" />
    <g filter="url(#t2)">
      {[[90, 1030], [330, 1050], [1420, 980], [1590, 1040], [1760, 960], [1870, 1040], [1500, 900]].map(([x, y], i) => <Flor7 key={i} x={x} y={y} s={salta(a, t + 0.1 + i * 0.07, 0.35, 2.2) * (1.7 + (i % 3) * 0.3)} cor={["#e2705a", "#fffaf0", "#f2a7a0", "#b79ad0"][i % 4]} rot={5 * s_(a * 2.6 + i)} />)}
      <g transform={`rotate(${bal * 0.5} 990 ${Y})`}>
        <Ps id="p7j5" a={a} k={9} x={jx} y={Y} s={S} {...JESUS2} expr={luz > 0.5 ? "olhos-fechados" : "sorri"} vira={-0.55} incl={-13 - bal} maoE={[-62, -150]} maoD={[50, -128]} />
        <Lia id="p7li5" a={a} k={7} x={lx} y={Y} s={S * 0.94} expr="sorri" vira={0.5} incl={13 + bal} maoE={[-52, -128]} maoD={[62, -126]} lagrima={0.55 * suave(a, t + 0.4, t + 1)} />
        {/* o braço dele envolve as costas dela; o dela passa na cintura dele */}
        <Braco7 de={[jx - 46 * S, Y - 220 * S]} ate={[lerp(930, lx - 118, ap), Y - 168 * S]} l={1} larg={2} marca />
        <Braco7 de={[lx + 40 * S, Y - 210 * S]} ate={[lerp(lx + 150, jx + 34, ap), Y - 128 * S]} l={1} cor="#e9b44c" larg={1.8} />
      </g>
      <Ov id="p7ob5" a={a} k={2} x={lerp(420, 505, ap)} y={1140} s={2.1} rot={6 + bal} expr={luz > 0.5 ? "doce" : "feliz"} vira={0.7} incl={10} maoE={[20, -112]} maoD={[138, -120]} lagrima={0.6 * suave(a, t + 0.5, t + 1.2)} />
      <ellipse cx={215} cy={988} rx={130} ry={15} fill={L} opacity={0.18} />
      <g transform="translate(215 980)"><CaixaVaso a={a} k={1} s={1.2} /></g>
    </g>
    <Petalas7 a={a} n={30} />
    {[[560, 560, 0.3], [1450, 520, 0.5], [640, 360, 0.9], [1520, 760, 1.2]].map(([x, y, dt], i) => <Coracao7 key={i} x={x + 10 * s_(a * 3 + i)} y={y - 50 * Math.max(0, u - dt)} s={salta(a, t + dt, 0.3, 2.2) * (1.8 - (i % 2) * 0.4)} rot={i % 2 ? 12 : -12} />)}
    <Brilhos a={a} pts={[[360, 420, 34], [1620, 360, 30], [460, 760, 22], [1720, 620, 24], [1420, 260, 20]]} />
    <Placa x={960} y={150} w={840} rot={-1.6} linhas={[["*JÁ PAGOU*", 148]]} s={salta(a, M.pagou - 0.05, 0.28)} />
  </V>;
};

// ------------------------------------------------------------------ F3a: o casal no sofá; ela envia, o celular dele apita
const SofaCor: React.FC<{ parte: "tras" | "frente" }> = ({ parte }) => <g transform="translate(960 1200) scale(2.5)"><Sofa parte={parte} cor="#5f9aa8" afunda={0} /></g>;
const sofa = (a: number) => {
  const envia = M.manda + 0.12, chega = M.casado + 0.1, p = suave(a, envia, chega), toque = k01(a, chega, chega + 0.5), viu = a > chega + 0.15;
  const vib = a > chega ? 9 * s_(a * 70) * Math.exp(-3 * (a - chega)) : 0, dedo = suave(a, envia - 0.3, envia - 0.02) - suave(a, envia + 0.08, envia + 0.4);
  const S = 2.4, Y = 1130, cx = 450, bx = 1470;
  const c1: [number, number] = [cx + 104 * S, Y - 186 * S], b1: [number, number] = [bx - 100 * S + vib, Y - 160 * S];
  const px = lerp(c1[0], b1[0], p), py = lerp(c1[1], b1[1], p) - 330 * s_(Math.PI * p);
  return <V>
    <Sala7 a={a} />
    <g filter="url(#t2)">
      <SofaCor parte="tras" />
      <Carla id="p7ca6" a={a} k={5} x={cx} y={Y} s={S} expr="sorri" vira={p > 0.1 ? 0.8 : 0.5} incl={p > 0.9 ? 8 : 3} maoE={[lerp(-50, 80, dedo), lerp(-130, -176, dedo)]} maoD={[104, -186]} />
      <Beto id="p7be6" a={a} k={6} x={bx} y={Y} s={S} expr={viu ? "espanto" : "calmo"} vira={viu ? -0.8 : 0.15} incl={viu ? -7 : 2 * s_(a * 2)} maoE={[-100, -160]} maoD={[56, -128]} />
      <SofaCor parte="frente" />
      <g transform={`translate(${c1[0] + 26} ${c1[1] - 34}) rotate(-8)`}><Celular6 s={2} tela={a > envia ? "envia" : "video"} brilho={0.3} toque={k01(a, envia - 0.04, envia + 0.4)} /></g>
      <circle cx={c1[0] + 10} cy={c1[1] + 8} r={28} fill={PELE.morena} stroke={L} strokeWidth={5} />
      <g transform={`translate(${b1[0] - 22} ${b1[1] - 40}) rotate(${8 + vib})`}><Celular6 s={2} tela={a > chega ? "notif" : "video"} brilho={a > chega ? 0.9 : 0} toque={toque} /></g>
      <circle cx={b1[0] - 8} cy={b1[1] + 4} r={28} fill={PELE.morena} stroke={L} strokeWidth={5} />
      {/* a ovelha no meio, de pipoca, cúmplice */}
      <Ov id="p7ob6" a={a} k={2} x={955} y={925} s={2} sentada expr={a > chega ? "ri" : "doce"} vira={p < 0.5 ? -0.7 : 0.75} olho={p < 0.5 ? [-16, 0] : [16, 0]} incl={p < 0.5 ? -5 : 5} maoE={[-34, -66]} maoD={[60 - 38 * abs(s_(a * 5)), -78 - 40 * abs(s_(a * 5))]} />
      <g transform={`translate(915 ${818})`}><Pipoca5 s={2} /></g>
      <Pipoquinha x={955 + (60 - 38 * abs(s_(a * 5))) * 2} y={925 - (78 + 40 * abs(s_(a * 5))) * 2} s={1.5} />
      {a > envia && a < chega + 0.05 && <g transform={`translate(${px} ${py}) rotate(${-26 * Math.cos(Math.PI * p) * -1}) scale(0.9)`}><AviaoCoracao /></g>}
    </g>
    {a > envia && <path d={`M${c1[0]} ${c1[1] - 60} Q${(c1[0] + b1[0]) / 2} ${c1[1] - 690} ${b1[0]} ${b1[1] - 60}`} fill="none" stroke="#fffaf0" strokeWidth={9} strokeDasharray="4 26" strokeLinecap="round" opacity={(p > 0.6 ? 1 : 0) * (1 - k01(a, chega, chega + 0.3))} />}
    {a > chega && a < chega + 0.6 && <path d={`M${b1[0] - 130} ${b1[1] - 150} l-46 -30 M${b1[0] - 140} ${b1[1] - 70} l-56 -2 M${b1[0] - 40} ${b1[1] - 190} l-8 -54`} stroke={L} strokeWidth={9} strokeLinecap="round" />}
    <Placa x={470} y={150} w={780} rot={-2} linhas={[["MANDA *PRA ELE(A)*", 80]]} s={salta(a, M.manda - 0.05, 0.26)} />
  </V>;
};

// ------------------------------------------------------------------ F3b: a reação; a aliança escorrega e voa (emenda no quadro 0)
export const VOO7 = { x: 740, y: 594, s: 1.6 };
const reacao = (a: number) => {
  const ve = M.ve - 0.02, mao = M.reac - 0.02, ela = M.reac + 0.26, solta = FIM - 0.52;
  const tela = a < mao, olhaMao = a >= mao && a < ela, olhaEla = a >= ela && a < solta;
  const susto = a > ve, v = Easing.in(Easing.quad)(k01(a, solta, FIM - 0.03));
  const S = 3.5, X = 1180, Y = 1480;
  const hd: [number, number] = [X + 112 * S, Y - 222 * S], he: [number, number] = [X - 92 * S, Y - 196 * S];
  const r0: [number, number] = [hd[0] + 26, hd[1] - 84 + 30 * suave(a, solta - 0.14, solta)];
  const rx = lerp(r0[0], VOO7.x, v), ry = lerp(r0[1], VOO7.y, v) - 300 * s_(Math.PI * v);
  const dedo = (d: string) => <><path d={d} fill="none" stroke={L} strokeWidth={46} strokeLinecap="round" /><path d={d} fill="none" stroke={PELE.morena} strokeWidth={36} strokeLinecap="round" /></>;
  return <V>
    <Sala7 a={a} />
    <g filter="url(#t2)">
      <g transform="translate(960 1420) scale(-3.2 3.2)"><Sofa parte="tras" cor="#5f9aa8" afunda={0} /></g>
      <Carla id="p7ca7" a={a} k={5} x={270} y={1330} s={2.9} expr="sorri" vira={0.75} incl={9 + 2 * s_(a * 3)} maoE={[-50, -130]} maoD={[40, -150]} />
      <Beto id="p7be7" a={a} k={11} x={X} y={Y} s={S} piscar={false} expr={susto ? "espanto" : "calmo"} vira={tela ? -0.45 : olhaMao ? 0.85 : olhaEla ? -0.9 : lerp(-0.9, -0.1, v)} incl={tela ? -6 : olhaMao ? 7 : olhaEla ? -5 : 0} maoE={[-92, -196]} maoD={[112, -222]} />
      <g transform="translate(960 1500) scale(-3.2 3.2)"><Sofa parte="frente" cor="#5f9aa8" afunda={0} /></g>
      <g transform={`translate(${he[0] - 6} ${he[1] - 66}) rotate(9)`}><Celular6 s={2.3} tela="notif" brilho={0.7} /></g>
      <circle cx={he[0]} cy={he[1] + 6} r={46} fill={PELE.morena} stroke={L} strokeWidth={6} />
      {/* a mão com o dedo da aliança */}
      {dedo(`M${hd[0] - 34} ${hd[1] - 10} L${hd[0] - 60} ${hd[1] - 116}`)}{dedo(`M${hd[0] - 10} ${hd[1] - 14} L${hd[0] - 16} ${hd[1] - 136}`)}{dedo(`M${hd[0] + 40} ${hd[1] - 4} L${hd[0] + 74} ${hd[1] - 82}`)}{dedo(`M${hd[0] + 16} ${hd[1] - 10} L${hd[0] + 30} ${hd[1] - 128}`)}
      <circle cx={hd[0] - 6} cy={hd[1]} r={50} fill={PELE.morena} stroke={L} strokeWidth={6} />
      {dedo(`M${hd[0] - 40} ${hd[1] + 8} q-34 0 -50 -34`)}
      {a < solta && <g transform={`translate(${r0[0]} ${r0[1]}) scale(1 0.55)`}><Alianca s={0.5} brilho={0} /></g>}
      <Ov id="p7ob7" a={a} k={2} x={610} y={1250} s={2.35} expr={a > solta ? "surpresa" : "ri"} vira={a > solta ? 0.4 : 0.75} olho={a > solta ? [10, -18] : [16, -4]} incl={6} maoE={[-30, -74]} maoD={[a > solta ? 40 : 56 - 36 * abs(s_(a * 6)), a > solta ? -96 : -76 - 46 * abs(s_(a * 6))]} />
      <g transform="translate(575 1010)"><Pipoca5 s={2.2} /></g>
      {a <= solta && <Pipoquinha x={610 + (56 - 36 * abs(s_(a * 6))) * 2.35} y={1250 - (76 + 46 * abs(s_(a * 6))) * 2.35} s={1.7} />}
      {a > solta && [0, 1, 2, 3, 4].map((i) => { const q = a - solta; return <Pipoquinha key={i} x={575 + (i - 2) * 190 * q} y={930 - 620 * q + 900 * q * q + i * 9} s={1.5} />; })}
    </g>
    {susto && a < ve + 0.55 && <path d={`M${X - 250} 250 l-52 -38 M${X - 272} 340 l-62 -8 M${X + 250} 250 l52 -38 M${X} 130 l0 -56`} stroke={L} strokeWidth={10} strokeLinecap="round" />}
    {a >= solta && <>
      <path d={`M${r0[0]} ${r0[1]} Q${lerp(r0[0], rx, 0.5)} ${Math.min(r0[1], ry) - 140 * v} ${rx} ${ry}`} fill="none" stroke="#fffaf0" strokeWidth={12} strokeDasharray="6 28" strokeLinecap="round" />
      <g filter="url(#t2)" transform={`translate(${rx} ${ry})`}><Alianca s={lerp(0.5, VOO7.s, v)} rot={360 * v} gira={Math.cos(v * Math.PI * 4)} brilho={0.7 * v} /></g>
    </>}
    <Brilhos a={a} pts={[[hd[0] + 90, hd[1] - 150, 24]]} />
  </V>;
};

export const PLANOS_7: Plano[] = [
  { de: C.a1, virada: true, cam: push(1.0, 1.04, 960, 540, 930, 540), cena: (a) => cartao(0, a, C.a1 + 0.1, M.cas, C.b1) },
  { de: C.b1, cam: push(1.0, 1.06, 960, 540, 940, 570), cena: festa },
  { de: C.a2, cam: push(1.0, 1.04, 960, 540, 930, 540), cena: (a) => cartao(1, a, C.a2, M.igr, C.b2) },
  { de: C.b2, cam: push(1.0, 1.06, 960, 540, 960, 540), cena: cidade },
  { de: C.a3, cam: push(1.0, 1.04, 960, 540, 930, 540), cena: (a) => cartao(2, a, C.a3, M.mar - 0.12, C.b3) },
  { de: C.b3, cam: push(1.0, 1.06, 960, 540, 960, 560), cena: perto },
  { de: C.f2, cam: push(1.0, 1.06, 960, 540, 960, 570), cena: vergonha },
  { de: C.abr, cam: push(1.0, 1.07, 960, 540, 960, 525), cena: abraco },
  { de: C.f3, cam: push(1.0, 1.05, 960, 540, 960, 560), cena: sofa },
  { de: C.reac, cam: push(1.0, 1.03, 960, 540, 960, 540), cena: reacao },
];
export const APOIO_7: Ap[] = [
  { t: w("F1", "Não") - 0.05, txt: "NÃO VAI TER *CASAMENTO*", ate: C.b1 - 0.05 },
  { t: M.n2 - 0.05, txt: "NÃO VAI TER *IGREJA*", ate: C.b2 - 0.05 },
  { t: M.n3 - 0.05, txt: "NÃO VAI TER *MAR*", ate: C.b3 - 0.05 },
  { t: w("F1", "acabou") - 0.05, txt: "ACABOU A *DISTÂNCIA*", ate: C.f2 - 0.05 },
  { t: w("F2", "E") - 0.05, txt: "E NÃO VAI TER *VERGONHA*", ate: C.abr - 0.04 },
  { t: M.jesus - 0.05, txt: "PORQUE *JESUS*…", ate: M.pagou - 0.1 },
  { t: w("F3", "quem") - 0.05, txt: "PRA QUEM É *CASADO COM VOCÊ*", ate: C.reac - 0.05 },
  { t: M.ve - 0.05, txt: "E VÊ A *REAÇÃO*", ate: FIM },
];
export const SFX_7: Sfx[] = [
  { t: C.a1 + 0.3, sfx: "baque", forca: 0.35 }, { t: M.cas - 0.06, sfx: "caneta", forca: 0.45 }, { t: C.b1, sfx: "whoosh", forca: 0.45 }, { t: C.b1 + 0.2, sfx: "sinos_alegria", forca: 0.4 },
  { t: M.igr - 0.06, sfx: "caneta", forca: 0.45 }, { t: C.b2, sfx: "whoosh", forca: 0.5 }, { t: C.b2 + 0.15, sfx: "coral_brilho", forca: 0.5 },
  { t: M.mar - 0.18, sfx: "caneta", forca: 0.45 }, { t: C.b3, sfx: "whoosh", forca: 0.55 }, { t: C.b3 + 0.4, sfx: "abraco", forca: 0.5 },
  { t: M.verg - 0.1, sfx: "luz", forca: 0.4 }, { t: C.abr + 0.3, sfx: "abraco", forca: 0.55 }, { t: M.pagou - 0.03, sfx: "impacto_luz", forca: 0.5 }, { t: M.pagou + 0.15, sfx: "sinos_alegria", forca: 0.4 },
  { t: M.manda + 0.1, sfx: "pop", forca: 0.4 }, { t: M.manda + 0.18, sfx: "whoosh", forca: 0.35 }, { t: M.casado + 0.1, sfx: "ding", forca: 0.55 },
  { t: M.ve, sfx: "boing", forca: 0.4 }, { t: FIM - 0.5, sfx: "tilintar", forca: 0.55 },
];
