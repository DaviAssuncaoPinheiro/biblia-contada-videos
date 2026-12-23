// Ep. 27 — PARTE 4, item 2 "IGREJA": a ovelha de gravata na porta · "nem a sua" · João vê a cidade sem templo · Deus é o templo (a igrejinha abre
// como presente) · a luz anda junto · Jesus do lado · aqui a gente se reúne · lá ninguém pergunta de que igreja você é.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor, Velocidade } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC, Pergaminho2 } from "../../estilo/v2/ovelha2";
import { JESUS2, PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Arvore2, Ceu2, Flores2, Morro2, Nuvem2, Passaros2, Sol2, Tufos } from "../../estilo/v2/cenario2";
import { Brilhos, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Anjo } from "../14-trombetas-nao-sao-o-fim/elenco";
import { Binoculo } from "../25-quem-ja-morreu/elenco5";
import { c01, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Campo27, CidadeLuz, Igrejinha, JOAO, Placa, PortaCeu, Raios27, Ref26 } from "./kit27";
import { Bairro4, Biblia4, Cracha, Gravata, IgrejaCaixa, Jardim4, MesaLanche, Nota4, Pena4, Prancheta, Simb, voo } from "./elenco4";

const L = MASC.linha, s_ = Math.sin;
const T = {
  nem: w("I2", "Nem"), sua: w("I2", "sua"),
  joao: w("I2b", "João"), cidade: w("I2b", "cidade"), escreveu: w("I2b", "escreveu"), nao: w("I2b", "não"), templo: w("I2b", "templo"),
  porque: w("I2c", "Porque"), deus: w("I2c", "Deus"), voce: w("I2c", "Você"), pra: w("I2c", "pra"), ele: w("I2c", "ele"),
  aqui: w("I2d", "Aqui"), reunir: w("I2d", "reunir"), la: w("I2d", "Lá"), perg: w("I2d", "perguntar"), igreja: w("I2d", "igreja"),
};
const C = {
  nem: D(T.nem - 0.06), joao: D(T.joao - 0.06), bino: D(T.nao - 0.06), deus: D(T.porque - 0.06), anda: D(T.voce - 0.06),
  jesus: D(T.pra - 0.06), aqui: D(T.aqui - 0.06), la: D(T.la - 0.06), voa: D(T.igreja - 0.06),
};

// ---------------------------------------------------------------- 1 — a ovelha de gravata chega na porta, Bíblia debaixo do braço
const c1 = (a: number) => {
  const chega = suave(a, INI.i2, INI.i2 + 0.9), pas = a < INI.i2 + 0.9 ? s_(a * 16) : 0, abre = 0.85 * suave(a, T.nem - 1.2, T.nem - 0.7), ac = suave(a, INI.i2 + 1.05, INI.i2 + 1.3);
  return <V>
    <Campo27 id="p4a" />
    <g filter="url(#t2)">
      <g transform="translate(1250 965)"><Igrejinha s={1.08} abre={abre} sino={16 * s_(a * 7) * Math.exp(-(a - INI.i2) * 0.8)} /></g>
      <Ov id="p4o1" a={a} k={1} x={lerp(230, 690, chega)} y={1090 - 24 * Math.abs(pas)} s={2.75} passo={pas} rot={3 * pas}
        expr={ac > 0.5 ? "ri" : "feliz"} vira={ac > 0.5 ? 0 : 0.5} objPeito={<Gravata />}
        maoE={[-60, -92]} objE={<g transform="translate(-12 -20)"><Biblia4 rot={-12} /></g>}
        maoD={[lerp(72, 128, ac), lerp(-70, -196 + 14 * s_(a * 13), ac)]} />
    </g>
    <Passaros2 pts={[[600 + a % 9 * 30, 320, 1.6], [690 + a % 9 * 30, 350, 1.2]]} />
    <Brilhos a={a} pts={[[1420, 290, 26], [960, 420, 20], [1620, 560, 22]]} />
  </V>;
};
// ---------------------------------------------------------------- 2 — "nem a sua": a igrejinha pula e encolhe; a ovelha se agarra na porta e olha pra você
const c2 = (a: number) => {
  const p = k01(a, T.nem, T.nem + 0.34), pulo = s_(Math.PI * p) * 120, enc = suave(a, T.sua - 0.06, T.sua + 0.16), [sx, sy] = amassa(a, [T.nem + 0.34, T.sua + 0.16], 0.14, 0.35);
  const s = lerp(1.6, 0.9, enc), tre = a > T.sua ? s_(a * 40) * 4 : 0;
  return <V>
    <Campo27 id="p4b" />
    <g filter="url(#t2)">
      <g transform={`translate(1130 ${1030 - pulo}) scale(${sx} ${sy})`}><Igrejinha s={s} /></g>
      <Ov id="p4o2" a={a} k={2} x={lerp(760, 850, enc) + tre} y={1100 - pulo * 0.5} s={2.45} rot={5 + 3 * enc} expr="medo" vira={0} olho={[0, 0]} orelha={0.8} objPeito={<Gravata />}
        maoE={[-118, -150]} objE={<g transform="translate(-6 -30)"><Biblia4 rot={-24} /></g>} maoD={[lerp(160, 150, enc), lerp(-140, -112, enc)]} />
    </g>
    <Velocidade a={a} de={T.sua - 0.04} ate={T.sua + 0.3} x={1130} y={660} r={380} n={11} abre={360} />
    <Poeira a={a} de={T.nem + 0.34} x={1130} y={1030} s={1.6} />
    {a > T.sua && <g transform={`translate(1010 ${430 + 40 * suave(a, T.sua, T.sua + 0.5)})`}><path d="M0 -36 q30 46 0 64 q-30 -18 0 -64 z" fill="#bfe0f0" stroke={L} strokeWidth={5} /></g>}
  </V>;
};
// ---------------------------------------------------------------- 3 — João no alto do monte, pena e pergaminho; a ovelha de binóculo; a cidade enorme
const c3 = (a: number) => {
  const sobe = suave(a, C.joao, T.cidade + 0.3), esc = a > T.escreveu - 0.1, mexe = esc ? s_(a * 18) : 0, bino = suave(a, C.joao + 0.3, C.joao + 0.7);
  return <V>
    <Ceu2 id="p4c" /><Nuvem2 x={520 + 14 * a % 40} y={320} s={1} /><Nuvem2 x={1780} y={170} s={0.9} />
    <g filter="url(#t2)" transform={`translate(1390 ${lerp(900, 800, sobe)})`}><CidadeLuz s={0.8 + 0.04 * sobe} a={a} /></g>
    <Morro2 id="p4cm" longe d="M500 830 Q1100 720 1500 800 T2200 760 L2200 1300 L500 1300 Z" cor="#c9dcae" />
    <path d="M1300 800 L1440 800 L1760 1100 L1100 1100 Z" fill="#f6d27a" stroke={L} strokeWidth={4} />
    <g filter="url(#t2)">
      <Morro2 id="p4cn" d="M-200 930 Q150 830 560 880 Q900 930 1060 1150 L-200 1200 Z" cor="#a9c77f" />
      <Ps id="p4j" a={a} k={3} x={340} y={975} s={1.92} {...JOAO} expr={a > T.cidade ? "espanto" : "calmo"} vira={esc ? 0.2 : 0.55} incl={esc ? 7 : -3} maoE={[-6, -142]} maoD={[76 + 8 * mexe, -160 + 3 * s_(a * 31)]}
        frente={<><g transform="translate(14 -140) rotate(-6)"><Pergaminho2 w={100} h={84} /></g><circle cx={-28} cy={-132} r={13} fill={PELE.media} stroke={L} strokeWidth={4} /><g transform={`translate(${54 + 8 * mexe} ${-138 + 3 * s_(a * 31)})`}><circle cx={26} cy={-22} r={13} fill={PELE.media} stroke={L} strokeWidth={4} /><Pena4 s={0.95} /></g></>} />
      <Ov id="p4o3" a={a} k={1} x={780} y={1070} s={2.1} rot={3 * s_(a * 2.4)} expr={a > T.cidade ? "ri" : "feliz"} vira={0.5} orelha={0.15}
        maoE={[lerp(-60, -30, bino), lerp(-80, -172, bino)]} maoD={[lerp(60, 66, bino), lerp(-80, -172, bino)]}
        objFrente={<g transform={`translate(${lerp(0, 14, bino)} ${lerp(-80, -189, bino)})`}><Binoculo /></g>} />
    </g>
    <Tufos pts={[[120, 1000], [560, 960], [960, 1040]]} /><Flores2 pts={[[200, 1060, 1.4], [580, 1040, 1.3]]} />
    <Brilhos a={a} pts={[[1100, 330, 30], [1700, 420, 26], [1420, 230, 22], [1860, 650, 20]]} />
    <Ref26 x={1620} y={170} txt="AP 21:22" s={1.35 * salta(a, T.escreveu - 0.04, 0.28)} rot={2} />
  </V>;
};
// ---------------------------------------------------------------- 4 — pelo binóculo: varre casas, portas, rua de ouro… no lugar do templo, só um clarão; a pena escreve
const LENTES = "M960 130 A420 420 0 1 0 960 790 A420 420 0 1 0 960 130 Z";
const c4 = (a: number) => {
  const pan = suave(a, C.bino, T.templo + 0.05), dx = lerp(560, 0, pan), clar = suave(a, T.templo - 0.3, T.templo + 0.15), esc = k01(a, C.bino + 0.16, T.templo + 0.45);
  const x0 = 530, larg = 860, px = x0 + larg * esc;
  return <V>
    <clipPath id="p4lente"><path d={LENTES} /></clipPath>
    <rect x={-300} y={-300} width={2520} height={1700} fill="#f3dfae" />
    <g clipPath="url(#p4lente)">
      <Ceu2 tipo="gloria" id="p4d" />
      <g transform={`translate(${960 + dx} 620)`}>
        <g filter="url(#t2)"><CidadeLuz s={1.06} a={a} /></g>
        <path d="M-900 0 L900 0 L1300 500 L-1300 500 Z" fill="#f6d27a" stroke={L} strokeWidth={5} />
        {[60, 140, 240].map((y, i) => <path key={y} d={`M${-1000 - y} ${y} L${1000 + y} ${y}`} stroke="#c99538" strokeWidth={5 + i} opacity={0.6} />)}
        {Array.from({ length: 17 }, (_, i) => <path key={i} d={`M${(i - 8) * 110} 0 L${(i - 8) * 210} 500`} stroke="#c99538" strokeWidth={4} opacity={0.45} />)}
        {clar > 0 && <g opacity={clar}><g transform="translate(0 -330)"><Raios27 a={a * 2} r={520} op={0.75} /><circle r={230 * (0.6 + 0.4 * clar)} fill="#fffbe6" filter="url(#bri2)" /><circle r={120} fill="#fffdf4" filter="url(#bri2)" /></g></g>}
      </g>
      <Brilhos a={a} pts={[[660, 300, 26], [1230, 250, 32], [960, 200, 24], [800, 540, 18]]} />
    </g>
    <path d={LENTES} fill="none" stroke={L} strokeWidth={46} /><path d={LENTES} fill="none" stroke="#7fa3c4" strokeWidth={26} />
    <path d="M620 290 Q680 200 800 180" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.8} />
    <g filter="url(#t2)"><Ov id="p4o4" a={a} k={3} x={1735} y={1170} s={2.1} expr="surpresa" vira={-0.6} olho={[-14, -6]} orelha={0.3} maoE={[-96, -176]} objE={<g transform="translate(-4 -6) scale(0.95)"><Binoculo /></g>} maoD={[40, -84]} /></g>
    <g transform="rotate(-1.4 960 850)">
      <path d="M480 772 L1436 762 L1444 924 L488 934 Z" fill="#fbf1d6" stroke={L} strokeWidth={7} strokeLinejoin="round" />
      <clipPath id="p4esc"><rect x={x0 - 10} y={740} width={larg * esc + 10} height={220} /></clipPath>
      <text clipPath="url(#p4esc)" x={960} y={888} fontFamily={FONTE.titulo} fontSize={120} fill={L} textAnchor="middle" textLength={larg} lengthAdjust="spacingAndGlyphs">NÃO VI <tspan fill="#c8392b">TEMPLO</tspan></text>
    </g>
    {esc < 0.99 && <g transform={`translate(${px} ${870 + 18 * s_(a * 30)})`}><Pena4 s={1.7} /></g>}
  </V>;
};
// ---------------------------------------------------------------- 5 — GOLPE: a igrejinha abre como caixa de presente e a luz toma a cidade
const ABRE = T.deus + 0.04;
const c5 = (a: number) => {
  const pre = k01(a, C.deus, ABRE), k = Easing.out(Easing.back(1.25))(k01(a, ABRE, ABRE + 0.5)), luz = Easing.out(Easing.cubic)(k01(a, ABRE, ABRE + 0.85)), tre = a < ABRE ? s_(a * 55) * 7 * pre : 0;
  const fl = a >= ABRE ? Math.exp(-7 * (a - ABRE)) : 0;
  return <V>
    <Ceu2 id="p4e" /><Nuvem2 x={420} y={300} s={1.1} /><Nuvem2 x={1600} y={260} s={1} />
    <Morro2 id="p4em" longe d="M-200 700 Q500 600 1100 690 T2200 650 L2200 1300 L-200 1300 Z" cor="#c9dcae" />
    <Bairro4 y={800} xs={[40, 270, 500, 1330, 1560, 1790]} s={1.05} />
    <Morro2 id="p4en" d="M-200 800 Q900 750 2200 800 L2200 1300 L-200 1300 Z" cor="#a9c77f" />
    {luz > 0 && <g><circle cx={1060} cy={720} r={1800 * luz} fill="#ffe9a0" opacity={0.42} /><g transform="translate(1060 720)"><Raios27 a={a * 2.4} r={1500 * luz} op={0.6} /></g><circle cx={1060} cy={700} r={270 * luz} fill="#fffbe6" opacity={0.85} filter="url(#bri2)" /></g>}
    <g filter="url(#t2)">
      <g transform={`translate(${1060 + tre} 890) scale(0.86)`}><IgrejaCaixa k={k} a={a} /></g>
      <Ov id="p4o5" a={a} k={1} x={360} y={1080 - (a > ABRE + 0.35 ? 46 * Math.abs(s_((a - ABRE - 0.35) * 8)) : 0)} s={2.35} rot={a < ABRE ? 0 : -7 * Math.exp(-3 * (a - ABRE))}
        expr={a < ABRE ? "surpresa" : a < ABRE + 0.5 ? "surpresa" : "ri"} vira={0.55} olho={[14, -6]} objPeito={<Gravata />}
        maoE={a < ABRE + 0.4 ? [-60, -84] : [-122, -200]} maoD={a < ABRE + 0.4 ? [70, -110] : [122, -200]} />
    </g>
    <Brilhos a={a} pts={[[760, 300, 40 * luz], [1380, 380, 36 * luz], [1060, 220, 30 * luz], [640, 620, 26 * luz], [1520, 640, 28 * luz]]} />
    {fl > 0.02 && <rect x={-300} y={-300} width={2520} height={1700} fill="#fffbe6" opacity={0.8 * fl} />}
  </V>;
};
// ---------------------------------------------------------------- 6 — a ovelha anda e a luz vai junto: rua, árvore, mesa
const Aura: React.FC<{ a: number; x: number; y: number; r?: number }> = ({ a, x, y, r = 430 }) => <g transform={`translate(${x} ${y})`}><Raios27 a={a * 1.4} r={r * 1.7} op={0.4} /><circle r={r} fill="#fff1b8" opacity={0.85} filter="url(#bri2)" /></g>;
const Chao: React.FC<{ id: string; dx: number }> = ({ id, dx }) => <g>
  <Morro2 id={`${id}n`} d="M-200 850 Q900 820 2200 850 L2200 1300 L-200 1300 Z" cor="#a9c77f" />
  <path d="M-200 930 L2200 930 L2200 1050 L-200 1050 Z" fill="#efdcae" stroke={L} strokeWidth={4} />
  {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={((((i * 230 - dx) % 2760) + 2760) % 2760) - 300} cy={955 + 60 * ((i * 7) % 3) / 2} rx={34} ry={11} fill="#dcc9a4" stroke={L} strokeWidth={3} />)}
</g>;
const c6 = (a: number) => {
  const dx = 1650 * k01(a, C.anda, C.jesus), pas = s_(a * 11);
  return <V>
    <Ceu2 id="p4f" /><Sol2 x={1700} y={170} r={66} /><Nuvem2 x={1100 - dx * 0.1} y={200} s={1} />
    <Morro2 id="p4fm" longe d="M-200 700 Q500 620 1100 690 T2200 650 L2200 1300 L-200 1300 Z" cor="#c9dcae" />
    <g transform={`translate(${-dx} 0)`}><Bairro4 y={860} xs={[60, 330, 600, 870]} s={1.25} /></g>
    <Chao id="p4f" dx={dx} />
    <Aura a={a} x={700} y={640} />
    <g transform={`translate(${-dx} 0)`} filter="url(#t2)"><Jardim4 x={1800} y={870} /></g>
    <g transform={`translate(${2760 - dx} 990) scale(1.25)`} filter="url(#t2)"><MesaLanche /></g>
    <g filter="url(#t2)"><Ov id="p4o6" a={a} k={1} x={700} y={1050 - 26 * Math.abs(pas)} s={2.65} rot={2.5 * pas} passo={pas} expr="ri" vira={0.35} objPeito={<Gravata />}
      maoE={[-96, -100 - 34 * pas]} maoD={[96, -100 + 34 * pas]} /></g>
    <Brilhos a={a} pts={[[440, 360, 30], [990, 300, 26], [1080, 640, 22], [380, 700, 20]]} />
  </V>;
};
// ---------------------------------------------------------------- 7 — Jesus caminhando do lado, conversando
const c7 = (a: number) => {
  const dx = 220 * (a - C.jesus), pas = s_(a * 9), entra = suave(a, C.jesus, C.jesus + 0.45), ri = a > T.ele - 0.1;
  return <V>
    <Ceu2 id="p4g" /><Sol2 x={1780} y={180} r={62} /><Nuvem2 x={520 - dx * 0.1} y={300} s={1} />
    <Morro2 id="p4gm" longe d="M-200 720 Q500 640 1100 710 T2200 670 L2200 1300 L-200 1300 Z" cor="#c9dcae" />
    <g filter="url(#t2)"><Arvore2 x={240 - dx * 0.6} y={860} s={1.6} /><Arvore2 x={1760 - dx * 0.6} y={860} s={1.45} seed={9} /><Arvore2 x={2500 - dx * 0.6} y={860} s={1.5} seed={4} /></g>
    <Chao id="p4g" dx={dx} />
    <Aura a={a} x={960} y={600} r={520} />
    <g filter="url(#t2)">
      <Ov id="p4o7" a={a} k={1} x={660} y={1070 - 22 * Math.abs(pas)} s={2.6} rot={2 * pas} passo={pas} expr={ri ? "ri" : "fala"} boca={0.3 + 0.7 * Math.abs(s_(a * 13))} vira={0.6} olho={[14, -8]} objPeito={<Gravata />}
        maoE={[-84, -96 - 26 * pas]} maoD={[118, -160 + 16 * s_(a * 6)]} />
      <Ps id="p4jes" a={a} k={2} x={lerp(1480, 1290, entra)} y={1075 - 14 * Math.abs(s_(a * 9 + 1.4))} s={2.35} {...JESUS2} expr={ri ? "sorri" : "calmo"} vira={-0.55} incl={-5} rot={-1.5 * pas} maoE={[-110, -176 + 8 * s_(a * 6 + 1)]} maoD={[66, -124 + 16 * pas]} />
    </g>
    <Passaros2 pts={[[920 + (a - C.jesus) * 60, 240, 1.5], [1000 + (a - C.jesus) * 60, 270, 1.1]]} />
    <Brilhos a={a} pts={[[360, 380, 24], [970, 420, 28], [1660, 360, 24]]} />
  </V>;
};
// ---------------------------------------------------------------- 8 — AQUI: culto simples de bairro, de mãos dadas, cantando
const G: Partial<Pessoa2Props>[] = [
  { tunica: "#7fb08a", cabeloTipo: "curto", cabelo: "#3a2517", barba: "curta", pele: PELE.morena, faixa: null },
  { mulher: true, tunica: "#e2705a", cabeloTipo: "cacheado", cabelo: "#4a2c1a", pele: PELE.escura, faixa: "#fbf0d8" },
  { mulher: true, tunica: "#b79ad0", cabeloTipo: "longo", cabelo: "#5a3420", pele: PELE.clara, faixa: null },
  { tunica: "#a9cfe0", cabeloTipo: "curto", cabelo: "#f3efe8", barba: "curta", barbaCor: "#f3efe8", pele: PELE.media, faixa: "#8a5631" },
];
const Salao: React.FC<{ a: number }> = ({ a }) => <g>
  <rect x={-300} y={-300} width={2520} height={1700} fill="#f8e8c4" />
  {[250, 720, 1200, 1670].map((x) => <g key={x}><path d={`M${x - 120} 640 L${x - 120} 330 Q${x} 170 ${x + 120} 330 L${x + 120} 640 Z`} fill="#bfe0ee" stroke={L} strokeWidth={8} strokeLinejoin="round" /><path d={`M${x - 120} 560 q60 -60 120 -20 q60 -40 120 10 L${x + 120} 640 L${x - 120} 640 Z`} fill="#a9c77f" stroke={L} strokeWidth={4} /><path d={`M${x} 250 L${x} 640 M${x - 120} 420 L${x + 120} 420`} stroke={L} strokeWidth={6} /><path d={`M${x - 100} 640 L${x + 100} 640 L${x + 320} 1100 L${x - 60} 1100 Z`} fill="#fff3b0" opacity={0.3 + 0.05 * s_(a * 2 + x)} /></g>)}
  <path d="M-200 800 L2200 800 L2200 1300 L-200 1300 Z" fill="#d9a86a" stroke={L} strokeWidth={6} />{[870, 960, 1060].map((y) => <path key={y} d={`M-200 ${y} L2200 ${y}`} stroke={L} strokeWidth={3} opacity={0.35} />)}
</g>;
const c8 = (a: number) => {
  const bal = s_(a * 4), sobe = suave(a, T.reunir - 0.15, T.reunir + 0.25);
  const xs = [200, 530, 1390, 1720], ym = lerp(-150, -196, sobe);
  return <V>
    <Salao a={a} />
    <g filter="url(#t2)">
      {G.map((g, i) => <Ps key={i} id={`p4g${i}`} a={a} k={i + 2} x={xs[i] + 9 * bal} y={1040 - 8 * Math.abs(s_(a * 4 + i))} s={2} {...g} expr={sobe > 0.5 && i % 2 ? "sorri" : "fala"} boca={0.35 + 0.65 * Math.abs(s_(a * 8 + i * 1.3))} rot={2 * bal} incl={5 * s_(a * 4 + i * 0.6)} vira={xs[i] < 960 ? 0.2 : -0.2} maoE={[-86, ym]} maoD={[86, ym]} />)}
      <Ov id="p4o8" a={a} k={1} x={955 + 9 * bal} y={1045 - 10 * Math.abs(s_(a * 4 + 2))} s={2.25} rot={3 * bal} expr={sobe > 0.5 ? "ri" : "fala"} boca={0.4 + 0.6 * Math.abs(s_(a * 8))} incl={6 * bal} objPeito={<Gravata />}
        maoE={[-112, (2 * ym) / 2.25]} maoD={[112, (2 * ym) / 2.25]} />
    </g>
    {[0, 1, 2, 3, 4, 5].map((i) => { const k = ((a * 0.55 + i * 0.37) % 1); return <g key={i} opacity={k < 0.85 ? 1 : (1 - k) / 0.15}><Nota4 x={[420, 800, 1130, 1500, 960, 300][i] + 30 * s_(a * 3 + i)} y={420 - 190 * k} s={1.1 * c01(k * 6)} cor={["#c8392b", "#4b86b4", "#4f9a62", "#e0952a"][i % 4]} /></g>; })}
    <Placa x={1650} y={205} w={430} linhas={[["*AQUI*", 130]]} s={salta(a, T.aqui - 0.02, 0.26)} rot={2} />
  </V>;
};
// ---------------------------------------------------------------- 9/10 — LÁ: a fila na porta, cada um com seu crachá… e os crachás voam
const FILA: { simb: Simb; x: number; p: Partial<Pessoa2Props> }[] = [
  { simb: "circulo", x: 190, p: { tunica: "#a9d0e8", cabeloTipo: "curto", cabelo: "#3a2517", barba: "curta", pele: PELE.morena, faixa: null } },
  { simb: "estrela", x: 500, p: { mulher: true, tunica: "#f3cd7a", cabeloTipo: "cacheado", cabelo: "#3f2718", pele: PELE.escura, faixa: null } },
  { simb: "folha", x: 810, p: { tunica: "#a5cf9e", cabeloTipo: "curto", cabelo: "#f3efe8", barba: "curta", barbaCor: "#f3efe8", pele: PELE.clara, faixa: null } },
];
const Vento: React.FC<{ a: number; de: number }> = ({ a, de }) => a < de ? null : <g fill="none" stroke="#fffdf6" strokeWidth={12} strokeLinecap="round" opacity={0.95}>{[210, 330, 470, 160].map((y, i) => { const x = ((a - de) * 1500 + i * 330) % 2500 - 500; return <path key={y} d={`M${x} ${y} q120 -40 240 0 t220 -10 q50 -30 10 -48`} />; })}</g>;
const fila = (a: number, voando: boolean) => {
  const t0 = T.igreja + 0.02;
  const solto = (i: number) => voando && a >= t0 + i * 0.09;
  const feliz = voando && a >= T.igreja + 0.45;
  return <>
    <Campo27 id={voando ? "p4j" : "p4i"} />
    <g filter="url(#t2)">
      <g transform="translate(1610 930)"><PortaCeu s={0.82} a={a} /></g>
    </g>
    <ChaoFila />
    <g filter="url(#t2)">
      {FILA.map((f, i) => <Ps key={i} id={`p4f${i}`} a={a} k={i + 2} x={f.x} y={1055 - (feliz ? 30 * Math.abs(s_(a * 9 + i)) : 5 * Math.abs(s_(a * 5 + i)))} s={1.95} {...f.p}
        expr={feliz ? "sorri" : solto(i) ? "espanto" : "firme"} vira={solto(i) && !feliz ? 0.6 : 0.3} incl={feliz ? 4 * s_(a * 5 + i) : -9} maoE={feliz ? [-90, -200] : [-52, -112]} maoD={feliz ? [90, -200] : [46, -130]} />)}
      <Ov id={voando ? "p4oa" : "p4o9"} a={a} k={1} x={1110} y={1060 - (feliz ? 44 * Math.abs(s_(a * 9)) : 0)} s={2.05} expr={feliz ? "ri" : solto(3) ? "surpresa" : "firme"} vira={0.35} incl={feliz ? 0 : -8}
        maoE={feliz ? [-120, -190] : [-64, -76]} maoD={feliz ? [120, -190] : [40, -90]} />
      <Anjo id={voando ? "p4an2" : "p4an"} a={a} k={6} x={1470} y={1035} s={1.9} semTrombeta olho={[-16, 0]} expr={voando && a > T.igreja + 0.3 ? "sorri" : "calmo"}
        maoE={voando ? [-96, -170 - 40 * suave(a, T.igreja + 0.15, T.igreja + 0.45)] : [-50, -150]} maoD={voando ? [96, -170 - 40 * suave(a, T.igreja + 0.15, T.igreja + 0.45)] : [52, -130]}
        objE={<g transform="translate(6 -30)"><Prancheta rot={voando ? -14 : -6} /></g>} />
    </g>
    <g filter="url(#t2)">
      {[...FILA.map((f, i) => ({ simb: f.simb, x: f.x, y: 1055 - 1.95 * 170, s: 1.35, i })), { simb: "coracao" as Simb, x: 1110, y: 1060 - 2.05 * 84, s: 1.25, i: 3 }].map((c) => {
        const q = voando ? voo(a, t0 + c.i * 0.09, c.x, c.y) : { x: c.x, y: c.y - 5 * Math.abs(s_(a * 5 + c.i)), rot: 4 * s_(a * 3 + c.i), k: 0 };
        return <g key={c.simb} transform={`translate(${q.x} ${q.y})`}><Cracha simb={c.simb} s={c.s} rot={q.rot} cordao={q.k === 0} /></g>;
      })}
    </g>
  </>;
};
const ChaoFila: React.FC = () => <g><path d="M-200 960 Q900 900 1560 915 L1760 930 Q1000 1010 -200 1090 Z" fill="#f6d27a" stroke={L} strokeWidth={4} />{[120, 420, 720, 1020, 1320].map((x) => <path key={x} d={`M${x} 1000 l70 -8`} stroke="#c99538" strokeWidth={7} strokeLinecap="round" />)}</g>;
const c9 = (a: number) => <V>
  {fila(a, false)}
  <Placa x={1060} y={160} w={300} linhas={[["*LÁ*", 140]]} s={salta(a, T.la - 0.02, 0.26)} rot={-2} />
  <Brilhos a={a} pts={[[1330, 260, 28], [1850, 420, 26], [1460, 130, 22]]} />
</V>;
const c10 = (a: number) => <V>
  {fila(a, true)}
  <Vento a={a} de={T.igreja - 0.02} />
  <Brilhos a={a} pts={[[350, 300, 30], [700, 260, 34], [1000, 320, 28], [1320, 220, 30], [1850, 420, 26]]} />
  {a > T.igreja + 0.4 && <g transform={`translate(1462 ${240 - 8 * s_(a * 6)}) scale(${salta(a, T.igreja + 0.4, 0.3)})`}><path d="M-34 -26 Q-30 -62 4 -62 Q40 -60 36 -30 Q34 -12 8 -2 L4 18" fill="none" stroke={L} strokeWidth={26} strokeLinecap="round" /><path d="M-34 -26 Q-30 -62 4 -62 Q40 -60 36 -30 Q34 -12 8 -2 L4 18" fill="none" stroke="#f2b934" strokeWidth={13} strokeLinecap="round" /><circle cx={4} cy={52} r={13} fill="#f2b934" stroke={L} strokeWidth={6} /></g>}
</V>;

export const PLANOS_4: Plano[] = [
  { de: INI.i2, virada: true, cam: push(1.0, 1.06, 960, 540, 940, 580), cena: c1 },
  { de: C.nem, cam: push(1.02, 1.08, 960, 560, 960, 580), cena: c2 },
  { de: C.joao, cam: push(1.0, 1.05, 960, 540, 990, 540), cena: c3 },
  { de: C.bino, cam: push(1.0, 1.04), cena: c4 },
  { de: C.deus, cam: push(1.06, 1.0, 1000, 580, 960, 540), tremor: (a) => tremor(a, [ABRE], 14, 0.35), cena: c5 },
  { de: C.anda, cam: push(1.0, 1.05, 960, 540, 900, 580), cena: c6 },
  { de: C.jesus, cam: push(1.0, 1.06, 960, 540, 960, 580), cena: c7 },
  { de: C.aqui, cam: push(1.0, 1.06, 960, 540, 960, 570), cena: c8 },
  { de: C.la, cam: push(1.0, 1.04, 960, 540, 960, 570), cena: c9 },
  { de: C.voa, cam: push(1.02, 1.07, 960, 540, 960, 540), cena: c10 },
];
export const APOIO_4: Ap[] = [
  { t: T.nem - 0.05, txt: "NEM A *SUA* IGREJA", ate: C.joao - 0.05 },
  { t: T.cidade - 0.05, txt: "JOÃO VIU A *CIDADE* INTEIRA", ate: C.bino - 0.05 },
  { t: T.deus - 0.05, txt: "*DEUS* É O TEMPLO", ate: C.anda - 0.05 },
  { t: T.voce - 0.05, txt: "ELE EM *TODO LUGAR*", ate: C.aqui - 0.05 },
  { t: T.reunir - 0.05, txt: "AQUI A GENTE SE *REÚNE*", ate: C.la - 0.05 },
  { t: T.perg - 0.05, txt: "SEM *CRACHÁ* NA PORTA", ate: INI.i3 - 0.05 },
];
export const SFX_4: Sfx[] = [
  { t: INI.i2 + 0.1, sfx: "passaros", forca: 0.3 }, { t: INI.i2 + 1.05, sfx: "sino", forca: 0.35 },
  { t: T.nem, sfx: "boing", forca: 0.4 }, { t: T.sua, sfx: "pop", forca: 0.4 },
  { t: C.joao, sfx: "whoosh", forca: 0.3 }, { t: T.escreveu - 0.05, sfx: "caneta", forca: 0.35 },
  { t: C.bino + 0.16, sfx: "caneta", forca: 0.4 }, { t: T.templo, sfx: "coral_brilho", forca: 0.4 },
  { t: ABRE, sfx: "impacto_luz", forca: 0.6 }, { t: ABRE + 0.25, sfx: "sinos_alegria", forca: 0.3 },
  { t: C.anda, sfx: "luz_passa", forca: 0.3 }, { t: T.pra, sfx: "luz", forca: 0.3 }, { t: T.ele, sfx: "risadinha", forca: 0.3 },
  { t: T.aqui, sfx: "pop", forca: 0.3 }, { t: T.reunir, sfx: "coral_brilho", forca: 0.3 },
  { t: T.la, sfx: "luz", forca: 0.35 }, { t: T.igreja, sfx: "vento_seco", forca: 0.4 }, { t: T.igreja + 0.02, sfx: "papel_arranca", forca: 0.35 }, { t: T.igreja + 0.45, sfx: "tilintar", forca: 0.35 },
];
