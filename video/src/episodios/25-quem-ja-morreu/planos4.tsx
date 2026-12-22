// Ep. 25 — PARTE 4: item 2, "ELES LEMBRAM DE NÓS?" (álbum da vó → o rico e os cinco irmãos, Lucas 16 → a Bíblia na estante). Tudo de dia.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { CRIANCA2, MOISES2, PELE, Pessoa2, Pessoa2Props, PROFETA2 } from "../../estilo/v2/pessoa2";
import { Arvore2, Ceu2, Cipreste2, Flores2, Morro2, Nuvem2, Passaros2, Pedra2, Sol2, Tufos, Vila2 } from "../../estilo/v2/cenario2";
import { Brilhos, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { JesusSentado } from "../22-oferta-que-deus-recusa/elenco6";
import { D, ET, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, FotoVo, Placa } from "./kit25";
import { AbraaoLazaro, AlbumBase, BibliaCapa, BracoFora, Coracao, Envelope, Foto, FundoJardim, FundoSala, Gotas, J, L, Leque, Lugar, MesaDeCima, RICO4, Rolo, TabuasG, VoIdade } from "./elenco4";

const s_ = Math.sin;
const M = {
  e: w("I2", "E"), lembram: w("I2", "lembram"), gente: w("I2", "gente"),
  jesus: w("I2b", "Jesus"), rico: w("I2b", "rico"), morreu: w("I2b", "morreu"), do: w("I2b", "Do"), lembrava: w("I2b", "lembrava"), cinco: w("I2b", "cinco"), irmaos: w("I2b", "irmãos"), implorou: w("I2b", "implorou"), manda: w("I2b", "manda"), familia: w("I2b", "família"),
  resposta: w("I2c", "resposta"), lucas: w("I2c", "Lucas"), foi: w("I2c", "foi"), nao: w("I2c", "não"), eles: w("I2c", "Eles"), moises: w("I2c", "Moisés"), profetas: w("I2c", "profetas"), que: w("I2c", "Que"), oucam: w("I2c", "ouçam"),
  recado: w("I2d", "recado"), mandar: w("I2d", "mandar"), escrito: w("I2d", "escrito"), ta: w("I2d", "tá"), fechado: w("I2d", "fechado"), tua: w("I2d", "tua"), estante: w("I2d", "estante"),
};
const C = {
  kiss: D(M.lembram - 0.1), jesus: D(M.jesus - 0.1), teatro: D(M.do - 0.08), irm: D(M.cinco - 0.14), impl: D(M.implorou - 0.08), manda: D(M.manda - 0.08),
  resp: D(M.resposta - 0.1), nao: D(M.foi - 0.06), moises: D(M.eles - 0.06), prof: D(M.profetas - 0.2), env: D(M.recado - 0.2), est: D(M.ta - 0.1),
};

// ---------------------------------------------------------------- P1 — álbum visto de cima; o casco vira a página
const fE = (a: number, v: 0 | 1) => v === 0 ? (
  <g filter="url(#t2)">
    <Foto id="a1" x={360} y={290} w={300} h={390} rot={-4} fundo="#cfe6ee"><FundoJardim w={300} h={390} /><g transform="translate(150 540) scale(1.2)"><VoIdade id="a1" idade={1} colo /></g></Foto>
    <Foto id="a2" x={700} y={420} w={200} h={260} rot={5} fundo="#f6e3b4"><FundoSala w={200} h={260} /><g transform="translate(100 390) scale(0.86)"><VoIdade id="a2" idade={1} /></g></Foto>
    <Coracao x={800} y={300} s={1.3} rot={-12} /><path d="M380 770 q40 -18 80 0 t80 0 t80 0 t80 0 M420 820 q40 -14 80 0 t80 0" stroke="#8a6c58" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
  </g>
) : (
  <g filter="url(#t2)">
    <Foto id="b1" x={380} y={300} w={460} h={420} rot={3} fundo="#f8d9b8"><FundoSala w={460} h={420} />
      <g transform="translate(160 590) scale(1.3)"><VoIdade id="b1" idade={2} /></g>
      <g transform="translate(330 450) scale(0.8)"><Ov id="p4b1o" a={a} k={3} x={0} y={0} expr="ri" maoE={[-90, -130]} maoD={[70, -80]} /></g></Foto>
    <Coracao x={620} y={830} s={1.1} rot={10} /><path d="M700 800 q30 -14 60 0 t60 0 t60 0" stroke="#8a6c58" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
  </g>
);
const fD = (a: number, v: 0 | 1) => v === 0 ? (
  <g filter="url(#t2)">
    <Foto id="c1" x={1060} y={290} w={440} h={400} rot={-2} fundo="#f6e3b4"><FundoSala w={440} h={400} />
      <g transform="translate(200 560) scale(1.25)"><VoIdade id="c1" idade={2} /></g>
      <path d="M0 330 L440 330 L440 420 L0 420 Z" fill="#c98a4e" {...J} />
      <g transform="translate(330 330)"><path d="M-70 -60 Q0 -96 70 -60 L64 -6 L-64 -6 Z" fill="#edb84c" {...J} /><path d="M-70 -60 Q0 -96 70 -60 Q30 -34 0 -50 Q-30 -34 -70 -60 Z" fill="#fff4d6" {...J} /></g></Foto>
    <path d="M1080 760 q40 -18 80 0 t80 0 t80 0 t80 0 t80 0 M1120 815 q40 -14 80 0 t80 0 t80 0" stroke="#8a6c58" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} /><Coracao x={1550} y={800} s={1.2} rot={14} />
  </g>
) : (
  <g filter="url(#t2)">
    <Foto id="d1" x={1050} y={292} w={480} h={430} rot={4} fundo="#cfe6ee"><FundoJardim w={480} h={430} /><g transform="translate(240 610) scale(1.4)"><VoIdade id="d1" idade={3} colo /></g></Foto>
    <Coracao x={1130} y={830} s={1.3} rot={-10} /><Coracao x={1210} y={850} s={0.8} rot={14} /><path d="M1270 800 q30 -14 60 0 t60 0 t60 0 t60 0" stroke="#8a6c58" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
  </g>
);
const cena1 = (a: number) => {
  const t0 = M.e - 0.05, p = suave(a, t0, t0 + 0.62), c = Math.cos(Math.PI * p);
  const toca = suave(a, t0 - 0.45, t0), sai = suave(a, t0 + 0.62, t0 + 1.0);
  const cx = 960 + 620 * c, cy = 840 - 120 * s_(Math.PI * p);
  return (
    <V>
      <MesaDeCima a={a} />
      <AlbumBase />
      {fE(a, 0)}{fD(a, 1)}
      {p >= 0.999 && <>{<path d="M300 160 L958 172 L958 910 L300 902 Z" fill="#f1dcae" {...J} />}{fE(a, 1)}</>}
      {p < 0.5 && <g transform={`translate(960 0) scale(${c} 1) translate(-960 0)`}><path d="M962 172 L1622 160 L1622 902 L962 910 Z" fill="#f1dcae" {...J} />{fD(a, 0)}</g>}
      {p >= 0.5 && p < 0.999 && <g transform={`translate(960 ${-30 * s_(Math.PI * p)}) scale(${-c} 1) translate(-960 0)`}><path d="M300 160 L958 172 L958 910 L300 902 Z" fill="#f1dcae" {...J} />{fE(a, 1)}</g>}
      <BracoFora x0={2000} y0={1300} x1={lerp(lerp(1720, cx, toca), 1700, sai)} y1={lerp(lerp(990, cy, toca), 1040, sai) + 6 * s_(a * 4)} s={1.05} />
      <Brilhos a={a} pts={[[1590, 560, 24], [240, 690, 30], [990, 120, 22]]} />
    </V>
  );
};
// ---------------------------------------------------------------- P2 — a vó mandando beijo na última foto
const cena2 = (a: number) => {
  const vira = Easing.out(Easing.cubic)(k01(a, C.kiss, C.kiss + 0.35)), solta = suave(a, M.lembram + 0.1, M.lembram + 0.5);
  return (
    <V>
      <MesaDeCima a={a} />
      <AlbumBase />
      <g transform={`translate(960 0) scale(${lerp(0.15, 1, vira)} 1) translate(-960 0)`}>
        <g filter="url(#t2)">
          <Foto id="k1" x={1000} y={230} w={580} h={620} rot={2.5 + 0.6 * s_(a * 1.6)} fundo="#fbe3b0">
            <circle cx={290} cy={260} r={280} fill="#fff3d0" /><FundoJardim w={580} h={620} />
            <g transform={`translate(270 960) scale(2.15)`}><VoIdade id="k1" idade={3} extra={{ maoD: [lerp(10, 92, solta), lerp(-264, -250, solta)], maoE: [-66, -128], incl: -5 + 2 * s_(a * 2.4) }} /></g>
          </Foto>
        </g>
      </g>
      {[0, 1, 2, 3].map((i) => { const t = M.lembram + 0.15 + i * 0.3, k = k01(a, t, t + 1.3); return k > 0 && k < 1 ? <g key={i} filter="url(#t2)"><Coracao x={1400 + 260 * k + 40 * s_(k * 7 + i)} y={520 - 330 * k + i * 16} s={1 + 0.8 * Math.min(1, k * 3)} rot={12 * s_(k * 8 + i)} op={1 - k * k} /></g> : null; })}
      <g filter="url(#t2)">
        <Ov id="p4o2" a={a} k={1} x={480} y={1350} s={3.1} expr={a > M.gente - 0.1 ? "doce" : "surpresa"} vira={0.45} olho={[18, -6]} incl={6 + 2 * s_(a * 2)} orelha={0.25} maoE={[-60, -96]} maoD={[108, -108]} />
      </g>
      <Balao x={600} y={370} w={790} h={250} txt={["ELA LEMBRA", "*DE MIM?*"]} tam={100} ponta={[500, 660]} s={salta(a, M.lembram + 0.12, 0.24)} rot={-2 + 0.6 * s_(a * 2)} />
    </V>
  );
};

// ---------------------------------------------------------------- P3 — Jesus conta a história numa colina; o livro pop-up se abre
const Campo: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <Ceu2 tipo="dia" id="p4c3" />
    <g filter="url(#t2)">
      <Sol2 x={1060} y={190} r={66} /><Nuvem2 x={1400 + 20 * s_(a * 0.6)} y={170} s={1.3} /><Nuvem2 x={420 + ((a * 14) % 200)} y={330} s={0.9} />
      <Passaros2 pts={[[f(620 + ((a * 40) % 500)), 160, 1.2], [f(690 + ((a * 40) % 500)), 190, 0.9]]} />
      <Morro2 d="M-200 640 Q200 460 620 600 Q980 430 1380 580 Q1700 470 2120 600 L2120 800 L-200 800 Z" cor="#c3d79c" longe />
      <Vila2 x={720} y={620} s={0.6} /><Cipreste2 x={900} y={630} s={0.8} longe /><Cipreste2 x={950} y={636} s={0.6} longe />
      <Morro2 d="M-200 760 Q300 620 900 720 Q1400 620 2120 720 L2120 1300 L-200 1300 Z" cor="#a9c77f" />
      <Arvore2 x={1780} y={800} s={1.7} seed={4} /><Arvore2 x={820} y={730} s={0.75} seed={11} />
      <Morro2 d="M-200 920 Q500 830 1100 910 Q1600 860 2120 920 L2120 1300 L-200 1300 Z" cor="#94b86a" />
      <Flores2 pts={[[90, 1000, 1.6], [640, 960, 1.3], [710, 1050, 1.6], [1010, 1000, 1.2], [1130, 1060, 1.5], [1800, 980, 1.7], [1870, 1070, 1.3], [520, 1070, 1.1]]} />
      <Tufos pts={[[260, 940, 1.6], [900, 940, 1.4], [1220, 1000, 1.2], [1700, 1040, 1.6]]} />
    </g>
  </g>
);
function f(n: number) { return Math.round(n); }
/** livro pop-up: k = paisagem de papel subindo */
const PopUp: React.FC<{ a: number; k: number }> = ({ a, k }) => (
  <g>
    <g filter="url(#t2)">
      <path d="M-230 -6 L0 26 L230 -6 L230 36 L0 72 L-230 36 Z" fill="#8f3a26" {...J} strokeWidth={6} />
      <path d="M-214 -30 Q-100 -46 0 4 Q100 -46 214 -30 L214 26 Q100 6 0 56 Q-100 6 -214 26 Z" fill="#fbf1d6" {...J} />
      <path d="M0 4 L0 56" stroke={L} strokeWidth={4} />
      <g transform={`scale(1 ${k})`}>
        <path d="M-200 -14 L-200 -150 L-150 -190 L-110 -130 L-60 -210 L-20 -20 Z" fill="#e8b27a" {...J} /><path d="M200 -14 L200 -130 Q150 -240 90 -170 Q50 -220 22 -20 Z" fill="#9cc26e" {...J} />
        <circle cx={-90} cy={-230} r={32} fill="#fbd26a" {...J} />
        <g transform="translate(-104 -8) scale(0.46)"><Pessoa2 {...RICO4} id="p4popr" expr="calmo" /></g>
        <path d="M112 -30 L106 -110 L126 -110 L122 -30 Z" fill="#a37450" {...J} strokeWidth={4} /><circle cx={116} cy={-134} r={42} fill="#7da05c" {...J} />
      </g>
    </g>
    {k > 0.05 && <Brilhos a={a} pts={[[-240, -190, 30 * k], [250, -150, 26 * k], [40, -270, 22 * k]]} />}
  </g>
);
const cena3 = (a: number) => {
  const abre = salta(a, M.rico - 0.15, 0.45, 1.6), aponta = suave(a, M.rico - 0.2, M.rico + 0.1);
  return (
    <V>
      <Campo a={a} />
      <g filter="url(#t2)">
        <Ps id="p4k1" a={a} k={4} x={700} y={1080} s={1.55} {...CRIANCA2} expr={a > M.rico ? "espanto" : "sorri"} vira={0.6} maoE={[-30, -170]} maoD={[30, -170]} />
        <Ps id="p4k2" a={a} k={5} x={210} y={1010} s={1.75} {...CRIANCA2} mulher tunica="#9d82b5" cabeloTipo="longo" cabelo="#3f2718" pele={PELE.morena} expr="sorri" vira={0.6} />
        <Ov id="p4o3" a={a} k={1} x={440} y={1085} s={2.3} expr={a > M.rico ? "surpresa" : "doce"} vira={0.55} olho={[18, -6]} incl={3 + 2 * s_(a * 2.1)} maoE={[-52, -96]} maoD={[60, -92]} />
      </g>
      <ellipse cx={1430} cy={1010} rx={270} ry={40} fill={L} opacity={0.14} />
      <g transform="translate(1450 990) scale(2.15)">
        <JesusSentado id="p4jc" a={a} expr="fala" olho={[-16, 0]} incl={-3 + 2 * s_(a * 2.4)} boca={0.3 + 0.6 * Math.abs(s_(a * 13))} maoE={[-116, lerp(-130, -150, aponta)]} maoD={[lerp(66, 90, aponta), lerp(-150, -200, aponta) + 6 * s_(a * 5)]} />
      </g>
      <g transform={`translate(1110 ${705 + 8 * s_(a * 2.2)})`}><PopUp a={a} k={Math.max(0.02, abre)} /></g>
      <g filter="url(#t2)"><Pedra2 x={60} y={1100} s={2.6} /><Pedra2 x={1880} y={1090} s={2.2} /></g>
    </V>
  );
};

// ---------------------------------------------------------------- P4 — dentro do livro: o vale seco, o abismo e o jardim
const cena4 = (a: number) => {
  const sobe = Easing.out(Easing.back(1.4))(k01(a, C.teatro, C.teatro + 0.45)), olha = suave(a, M.lembrava - 0.3, M.lembrava);
  return (
    <V>
      <Lugar a={a} moldura>
        <g transform={`translate(1460 800) scale(1 ${sobe})`} filter="url(#t2)"><g transform="scale(1.45)"><AbraaoLazaro a={a} id="4" /></g></g>
        <g transform={`translate(450 960) scale(1 ${sobe})`} filter="url(#t2)">
          <g transform="scale(1.82)">
            <Pessoa2 {...RICO4} expr="triste" vira={lerp(0.1, 0.8, olha)} incl={lerp(-6, 3, olha)} boca={0} maoE={[lerp(-66, -84, olha), -170 + 10 * s_(a * 10)]} maoD={[lerp(84, 58, olha), lerp(-190, -322, olha)]} objE={<Leque rot={-30 + 24 * s_(a * 10)} />} />
          </g>
          <Gotas a={a} x={6} y={-575} s={1.5} />
        </g>
        {a > M.lembrava - 0.1 && [0, 1, 2].map((i) => { const k = salta(a, M.lembrava - 0.05 + i * 0.14, 0.2); return k > 0 ? <circle key={i} cx={600 + i * 78} cy={360 - i * 46} r={(22 + i * 14) * k} fill="#fffdf6" {...J} strokeWidth={5} /> : null; })}
      </Lugar>
    </V>
  );
};

// ---------------------------------------------------------------- P5 — a lembrança: os cinco irmãos no banquete
const IRM: Partial<Pessoa2Props>[] = [
  { tunica: "#7d4a9a" }, { tunica: "#3f7f86", cabecaCor: "#e8b85a", barba: "curta" }, { tunica: "#b8566a", cabecaCor: "#f3e6c8" }, { tunica: "#4f6fa8", cabecaCor: "#e2705a", barba: "curta" }, { tunica: "#6f8a50", cabecaCor: "#f6d27a" },
];
const Nuvem: React.FC = () => <path d="M620 850 C490 850 470 700 560 660 C470 560 540 420 660 430 C650 300 830 230 940 300 C1010 190 1250 200 1300 300 C1430 220 1640 270 1640 400 C1790 380 1880 540 1790 640 C1880 720 1820 860 1690 850 C1620 930 1440 930 1380 870 C1290 940 1070 940 990 870 C900 930 700 920 620 850 Z" />;
const cena5 = (a: number) => {
  const k = salta(a, C.irm - 0.05, 0.3, 1.4);
  return (
    <V>
      <Lugar a={a}>
        <g filter="url(#t2)">
          <g transform="translate(240 1215) scale(2.45)"><Pessoa2 {...RICO4} expr="triste" vira={0.7} incl={-4 + 1.5 * s_(a * 3)} boca={0} maoD={[30, -196]} /></g>
          <Gotas a={a} x={250} y={470} s={1.4} />
          <circle cx={410} cy={520} r={20} fill="#fffdf6" {...J} /><circle cx={490} cy={470} r={32} fill="#fffdf6" {...J} />
        </g>
        <g transform={`translate(1180 590) scale(${k}) translate(-1180 -590)`}>
          <g fill="#fffdf6" stroke={L} strokeWidth={16} strokeLinejoin="round" filter="url(#t2)"><Nuvem /></g>
          <clipPath id="p4nuv"><Nuvem /></clipPath>
          <g clipPath="url(#p4nuv)">
            <rect x={400} y={200} width={1500} height={800} fill="#fbe7bd" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={480 + i * 210} y={200} width={90} height={800} fill="#e8b26a" opacity={0.22} />)}
            <path d="M520 350 Q660 420 800 350 Q940 420 1080 350 Q1220 420 1360 350 Q1500 420 1640 350 Q1780 420 1840 350" stroke="#b4452f" strokeWidth={22} fill="none" />
            <g filter="url(#t2)">
              {IRM.map((r, i) => { const x = 690 + i * 245, ri = Math.abs(s_(a * 9 + i * 1.7)); return (
                <g key={i} transform={`translate(${x} ${980 - 12 * ri + (i % 2) * 18}) scale(1.28)`}>
                  <Pessoa2 {...RICO4} {...r} id={`p4ir${i}`} expr={i % 2 ? "sorri" : "fala"} boca={0.4 + 0.6 * ri} incl={6 * s_(a * 6 + i * 2)} maoE={i % 2 ? [-84, -230] : [-50, -150]} maoD={i % 2 ? [50, -150] : [88, -236 - 16 * ri]} objD={i % 2 ? undefined : <path d="M-16 -44 L16 -44 Q14 -16 3 -14 L3 2 L14 6 L-14 6 L-3 2 L-3 -14 Q-14 -16 -16 -44 Z" fill="#edbd4f" {...J} strokeWidth={3.4} />} />
                </g>); })}
              <path d="M480 770 L1880 770 L1880 1000 L480 1000 Z" fill="#c2513a" {...J} /><path d="M480 750 L1880 750 L1880 780 L480 780 Z" fill="#fbeed4" {...J} />
              {[760, 1010, 1250, 1500].map((x, i) => <g key={i} transform={`translate(${x} 750)`}><ellipse rx={88} ry={15} fill="#edbd4f" {...J} />{i % 2 ? <g><path d="M-54 -6 Q-50 -58 8 -56 Q58 -52 54 -6 Z" fill="#b9793f" {...J} /><path d="M48 -30 L82 -48" stroke={L} strokeWidth={18} strokeLinecap="round" /><path d="M48 -30 L82 -48" stroke="#fbeed4" strokeWidth={8} strokeLinecap="round" /></g> : <g>{[[-28, -18], [10, -20], [36, -14], [-8, -42], [20, -44]].map(([gx, gy], j) => <circle key={j} cx={gx} cy={gy} r={18} fill={j % 2 ? "#8c5a9e" : "#e2705a"} {...J} strokeWidth={3} />)}</g>}</g>)}
            </g>
          </g>
          {IRM.map((_, i) => { const t = M.cinco - 0.05 + i * 0.14, p = salta(a, t, 0.22, 2.4); return p > 0 ? <g key={i} transform={`translate(${690 + i * 245} ${348 + (i % 2) * 18}) scale(${p})`}><circle r={52} fill={i === 4 && a > t ? COR.verm : "#fffaf0"} {...J} strokeWidth={7} /><text y={25} fontFamily={FONTE.titulo} fontSize={72} fill={i === 4 ? "#fffaf0" : COR.tinta} textAnchor="middle">{i + 1}</text></g> : null; })}
        </g>
      </Lugar>
    </V>
  );
};

// ---------------------------------------------------------------- P6 — "E implorou": mãos juntas, joga o leque
const cena6 = (a: number) => {
  const junta = Easing.out(Easing.back(1.4))(k01(a, C.impl, C.impl + 0.3));
  return (
    <V>
      <Lugar a={a}>
        <g filter="url(#t2)">
          <g transform="translate(1500 800) scale(1.3)"><AbraaoLazaro a={a} id="6" /></g>
          <g transform={`translate(${520 + 3 * s_(a * 22)} 1340) scale(3.0)`}><Pessoa2 {...RICO4} expr="chora" vira={0.55} incl={3 + 2 * s_(a * 4)} lagrima={k01(a, M.implorou, M.implorou + 0.5)} maoE={[lerp(-80, -10, junta), lerp(-140, -196, junta) + 3 * s_(a * 18)]} maoD={[lerp(80, 14, junta), lerp(-140, -196, junta) + 3 * s_(a * 18)]} /></g>
          <g transform={`translate(${lerp(240, 90, junta)} ${lerp(640, 1000, k01(a, C.impl, C.impl + 0.6))}) scale(2)`}><Leque rot={lerp(-20, -150, k01(a, C.impl, C.impl + 0.6))} /></g>
          <Gotas a={a} x={520} y={340} s={1.5} />
        </g>
      </Lugar>
    </V>
  );
};
// ---------------------------------------------------------------- P7 — mãos em concha gritando pro outro lado
const cena7 = (a: number) => {
  const g = pulso(a, [M.manda, M.familia], 5);
  return (
    <V>
      <Lugar a={a}>
        <g filter="url(#t2)">
          <g transform="translate(1560 800) scale(1.15)"><AbraaoLazaro a={a} id="7" /></g>
          <g transform={`translate(420 1340) rotate(${3 + 2 * g}) scale(${2.9 * (1 + 0.03 * g)})`}><Pessoa2 {...RICO4} expr="clama" vira={0.7} incl={4} boca={0.6 + 0.4 * Math.abs(s_(a * 12))} maoE={[-30, -256]} maoD={[50, -258]} /></g>
          <Gotas a={a} x={430} y={340} s={1.4} />
          {[0, 1, 2].map((i) => { const p = (a * 1.6 + i / 3) % 1; return <path key={i} d={`M${640 + p * 420} ${470 - p * 60} q${50 + p * 50} ${70 + p * 40} 0 ${150 + p * 90}`} stroke={L} strokeWidth={12 - p * 6} fill="none" strokeLinecap="round" opacity={1 - p} />; })}
        </g>
        <Balao x={1270} y={360} w={880} h={300} txt={["AVISA A MINHA", "*FAMÍLIA!*"]} tam={106} ponta={[740, 500]} s={salta(a, M.manda - 0.04, 0.26) * (1 + 0.05 * pulso(a, [M.familia], 6))} rot={-1.5 + s_(a * 14) * 0.6 * g} />
      </Lugar>
    </V>
  );
};

// ---------------------------------------------------------------- P8 — Abraão, sereno, responde
const cena8 = (a: number) => {
  const mao = suave(a, M.resposta, M.resposta + 0.5);
  return (
    <V>
      <Lugar a={a}>
        <g filter="url(#t2)">
          <g transform="translate(330 850) scale(1.35)"><Pessoa2 {...RICO4} expr="triste" vira={0.8} incl={3} boca={0} maoE={[-12, -196]} maoD={[14, -196]} /></g>
          <g transform="translate(1400 1220) scale(2.75)"><AbraaoLazaro a={a} id="8" abr={{ expr: "fala", boca: 0.25 + 0.55 * Math.abs(s_(a * 9)), vira: -0.7, incl: -3 + 2 * s_(a * 2), maoE: [lerp(-60, -112, mao), lerp(-130, -190, mao)], maoD: [40, -150] }} /></g>
        </g>
      </Lugar>
      {a >= M.lucas - 0.05 && ET("LC 16:29", M.lucas - 0.05, 1010, 360, 96, -3)}
    </V>
  );
};

// ---------------------------------------------------------------- P9 — "NÃO." cai no abismo
const cena9 = (a: number) => {
  const hit = M.nao + 0.06, cai = Easing.in(Easing.cubic)(k01(a, hit - 0.24, hit)), p = Math.max(0, a - hit);
  return (
    <V>
      <Lugar a={a}>
        <g filter="url(#t2)">
          <g transform="translate(300 860) scale(1.7)"><Pessoa2 {...RICO4} expr={p > 0 ? "chora" : "clama"} vira={0.8} incl={p > 0 ? -7 : 0} boca={p > 0 ? 0 : 0.6} lagrima={p > 0 ? 0.6 : 0} maoE={p > 0 ? [-66, -128] : [-30, -256]} maoD={p > 0 ? [66, -128] : [50, -258]} /></g>
          <g transform="translate(1560 810) scale(1.75)"><AbraaoLazaro a={a} id="9" abr={{ expr: "calmo", maoE: [-106, -206] }} /></g>
        </g>
        {p === 0 && cai > 0 && <ellipse cx={965} cy={790} rx={260 * cai} ry={40 * cai} fill={L} opacity={0.2} />}
        {cai > 0 && <g transform={`translate(965 ${lerp(-500, 560, cai) + (p > 0 ? -26 * Math.exp(-9 * p) * Math.abs(s_(p * 22)) : 0)}) rotate(${lerp(-14, -3, cai)})`} filter="url(#t2)">
          <path d="M-344 -180 L344 -188 L330 188 L-334 180 Z" fill="#c2513a" {...J} strokeWidth={10} />
          <path d="M-308 -146 L308 -154 L296 152 L-298 146 Z" fill="#fffaf0" {...J} strokeWidth={6} />
          <text y={104} fontFamily={FONTE.titulo} fontSize={292} fill={COR.verm} textAnchor="middle">NÃO.</text>
        </g>}
        {p > 0 && <Impacto a={a} de={hit} x={965} y={750} r={340} n={14} />}
        {p > 0 && p < 0.7 && [-1, 1].map((l) => [0, 1, 2].map((i) => <circle key={`${l}${i}`} cx={965 + l * (330 + p * (260 + i * 120))} cy={740 - i * 34 * p * 3} r={(46 - i * 9) * (0.6 + p)} fill="#f1e0bc" stroke={L} strokeWidth={3} opacity={1 - p / 0.7} />))}
      </Lugar>
    </V>
  );
};

// ---------------------------------------------------------------- P10 — Moisés com as tábuas
const Monte: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <Ceu2 tipo="gloria" id="p4c10" />
    {Array.from({ length: 16 }, (_, i) => { const g = (i / 16) * Math.PI * 2 + a * 0.09; return <path key={i} d={`M700 470 L${700 + Math.cos(g - 0.06) * 1900} ${470 + s_(g - 0.06) * 1900} L${700 + Math.cos(g + 0.06) * 1900} ${470 + s_(g + 0.06) * 1900} Z`} fill="#fff6d0" opacity={0.6} />; })}
    <g filter="url(#t2)">
      <Nuvem2 x={1560 + 16 * s_(a)} y={210} s={1.4} />
      <Morro2 d="M820 820 L1280 330 L1360 390 L1450 300 L1980 820 Z" cor="#d9b183" longe />
      <Morro2 d="M-200 780 Q300 650 800 760 Q1400 660 2120 760 L2120 1300 L-200 1300 Z" cor="#e3c48c" />
      <Morro2 d="M-200 930 Q600 850 1300 940 Q1700 880 2120 920 L2120 1300 L-200 1300 Z" cor="#d4ae74" />
      <Pedra2 x={1150} y={960} s={2.4} /><Pedra2 x={160} y={930} s={2} /><Tufos pts={[[260, 960, 1.6], [1330, 1000, 1.4], [1760, 960, 1.6]]} />
    </g>
  </g>
);
const cena10 = (a: number) => {
  const sobe = Easing.out(Easing.back(1.5))(k01(a, C.moises, C.moises + 0.45)), y = lerp(-140, -214, sobe);
  return (
    <V>
      <Monte a={a} />
      <g filter="url(#t2)">
        <g transform="translate(690 1210) scale(2.6)">
          <Pessoa2 id="p4mo" {...MOISES2} expr="calmo" vira={0.15} incl={-2 + 1.2 * s_(a * 2)} maoE={[-86, y + 20]} maoD={[86, y + 20]} />
          <g transform={`translate(0 ${y + 6}) scale(0.95)`}><TabuasG /></g>
          {[-1, 1].map((l) => <circle key={l} cx={l * 80} cy={y + 26} r={13} fill={PELE.media} stroke={L} strokeWidth={4} />)}
        </g>
      </g>
      <Placa x={1400} y={420} w={700} rot={2} linhas={[["MOISÉS", 176]]} s={salta(a, M.moises - 0.04, 0.24)} />
      <Brilhos a={a} pts={[[420, 420, 34], [1010, 380, 28], [1760, 690, 30]]} />
    </V>
  );
};
// ---------------------------------------------------------------- P11 — os profetas abrem os rolos; "Que ouçam": apontam pra você
const PROFS: Partial<Pessoa2Props>[] = [
  {}, { tunica: "#c98a5a", cabecaCor: "#6f9cc0", barba: "longa", barbaCor: "#e3ddd0", pele: PELE.media }, { tunica: "#8a9fd0", cabecaCor: "#e2a05a", barbaCor: "#8a6a52", pele: PELE.morena }, { tunica: "#b56a78", cabecaCor: "#e8d9b9", barba: "longa", barbaCor: "#4a2f1e", pele: PELE.clara },
];
const Dedo: React.FC<{ pele: string }> = ({ pele }) => (
  <g><circle r={25} fill={pele} {...J} /><path d="M-14 8 q14 12 28 0 M-18 20 q18 12 34 -2" fill="none" stroke={L} strokeWidth={3} /><circle cx={0} cy={-6} r={11} fill={pele} {...J} /><path d="M-4 -10 q4 -4 9 -1" stroke="#fff" strokeWidth={3} fill="none" /></g>
);
const cena11 = (a: number) => {
  const aponta = salta(a, M.que - 0.04, 0.26, 2);
  return (
    <V>
      <Monte a={a} />
      <g filter="url(#t2)">
        {PROFS.map((r, i) => {
          const ent = Easing.out(Easing.back(1.3))(k01(a, C.prof - 0.05 + i * 0.09, C.prof + 0.3 + i * 0.09)), x = 280 + i * 450, abre = suave(a, C.prof + 0.15 + i * 0.09, C.prof + 0.6 + i * 0.09), ap = k01(a, M.que - 0.04, M.que + 0.1);
          return (
            <g key={i} transform={`translate(${x - 700 * (1 - ent)} ${1090 - 12 * Math.abs(s_(a * 5 + i)) * (1 - ap)}) scale(1.9)`}>
              <Pessoa2 id={`p4pf${i}`} {...PROFETA2} {...r} expr={ap > 0.5 ? "calmo" : "fala"} boca={0.5} vira={0} incl={3 * s_(a * 3 + i)} maoE={[-64, -176]} maoD={ap > 0 ? [60, -186] : [52, -176]} />
              <g transform={`translate(${-ap * 34} -176) scale(${1 - ap * 0.25} 1)`}><Rolo k={abre} w={112} h={104} /></g>
              <circle cx={-56 - ap * 20} cy={-178} r={12} fill={(r.pele as string) ?? PELE.escura} stroke={L} strokeWidth={4} />
              {ap > 0 ? <g transform={`translate(${52} -186) scale(${aponta})`}><Dedo pele={(r.pele as string) ?? PELE.escura} /></g> : <circle cx={56} cy={-178} r={12} fill={(r.pele as string) ?? PELE.escura} stroke={L} strokeWidth={4} />}
            </g>
          );
        })}
      </g>
      {a < M.que - 0.06 ? <Placa x={1390} y={190} w={840} rot={-2} linhas={[["OS PROFETAS", 128]]} s={salta(a, M.profetas - 0.08, 0.24)} /> : <Placa x={1390} y={190} w={820} rot={2} linhas={[["*QUE OUÇAM!*", 140]]} s={salta(a, M.que - 0.04, 0.24, 2.2)} />}
    </V>
  );
};

// ---------------------------------------------------------------- P12 — o envelope "RECADO" vira a Bíblia
const cena12 = (a: number) => {
  const voa = Easing.out(Easing.cubic)(k01(a, C.env - 0.05, C.env + 0.7)), t = M.escrito - 0.35, gira = suave(a, t, t + 0.6), c = Math.cos(Math.PI * gira), biblia = gira >= 0.5, luz = suave(a, t + 0.2, t + 0.7);
  const x = lerp(-300, 1180, voa), y = lerp(880, 500, voa) - 160 * s_(Math.PI * voa) + 14 * s_(a * 3);
  return (
    <V>
      <Ceu2 tipo="dia" id="p4c12" />
      <g filter="url(#t2)"><Nuvem2 x={260 + ((a * 30) % 300)} y={330} s={1.4} /><Nuvem2 x={1680 - ((a * 22) % 200)} y={200} s={1.1} /><Nuvem2 x={1760} y={760} s={1.6} />
        <Morro2 d="M-200 900 Q400 780 1000 890 Q1500 790 2120 880 L2120 1300 L-200 1300 Z" cor="#a9c77f" /><Vila2 x={1600} y={880} s={0.7} /><Flores2 pts={[[800, 1010, 1.4], [1100, 980, 1.2], [1500, 1040, 1.5], [1850, 990, 1.3]]} />
      </g>
      {luz > 0 && <g>{Array.from({ length: 16 }, (_, i) => { const g = (i / 16) * Math.PI * 2 + a * 0.2; return <path key={i} d={`M1180 500 L${1180 + Math.cos(g - 0.07) * 1400} ${500 + s_(g - 0.07) * 1400} L${1180 + Math.cos(g + 0.07) * 1400} ${500 + s_(g + 0.07) * 1400} Z`} fill="#ffe08a" opacity={0.5 * luz} />; })}<ellipse cx={1180} cy={500} rx={430 * luz} ry={430 * luz} fill="#fff1b8" opacity={0.95} filter="url(#bri2)" /></g>}
      {voa < 0.98 && [0, 1, 2].map((i) => <path key={i} d={`M${x - 330 - i * 30} ${y - 90 + i * 90} l${-180 + i * 30} ${20 - i * 6}`} stroke="#fffaf0" strokeWidth={14} strokeLinecap="round" />)}
      <g transform={`translate(${x} ${y}) rotate(${lerp(-22, -3, voa) + 2 * s_(a * 2.4)}) scale(${(Math.abs(c) + 0.03) * (biblia ? 1.3 : 1.15)} ${biblia ? 1.3 : 1.15})`}>{biblia ? <BibliaCapa /> : <Envelope />}</g>
      <g filter="url(#t2)"><Ov id="p4o12" a={a} k={1} x={360} y={1130} s={2.5} expr={biblia ? "surpresa" : "doce"} vira={0.55} olho={[18, -16]} incl={-3 + 2 * s_(a * 2)} maoE={[-70, -70]} maoD={[lerp(70, 104, voa), lerp(-70, -160, voa)]} /></g>
      {biblia && <Impacto a={a} de={t + 0.3} x={1180} y={500} r={330} n={12} />}
      <Brilhos a={a} pts={[[820, 300, 36 * luz], [1540, 330, 30 * luz], [1500, 760, 26 * luz], [860, 740, 22 * luz]]} />
    </V>
  );
};

// ---------------------------------------------------------------- P13 — a estante da sala: poeira, sopro, espirro
const POEIRA = Array.from({ length: 30 }, (_, i) => ({ x: -130 + ((i * 97) % 270), g: -Math.PI * (0.05 + ((i * 53) % 90) / 100), v: 90 + ((i * 131) % 250), r: 12 + ((i * 29) % 30) }));
const Sala: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-300} y={-300} width={2520} height={1200} fill="#f6e1c0" />
    {Array.from({ length: 24 }, (_, i) => <g key={i}><rect x={-240 + i * 105} y={-300} width={40} height={1180} fill="#eccd9e" opacity={0.55} />{[120, 330, 540, 750].map((y) => <circle key={y} cx={-168 + i * 105} cy={y + (i % 2) * 90} r={7} fill="#d8604a" opacity={0.35} />)}</g>)}
    <g filter="url(#t2)">
      <path d="M-300 872 L2220 872 L2220 1300 L-300 1300 Z" fill="#c9925c" {...J} />{[920, 990].map((y) => <path key={y} d={`M-300 ${y} L2220 ${y}`} stroke={L} strokeWidth={3} opacity={0.35} />)}
      {/* janela */}
      <rect x={1610} y={130} width={420} height={420} fill="#a9d6ea" {...J} strokeWidth={14} /><circle cx={1700} cy={230} r={44} fill="#fbe2a0" {...J} /><path d="M1612 470 Q1750 380 1900 450 L2028 440 L2028 548 L1612 548 Z" fill="#8fb36a" {...J} /><path d="M1820 130 L1820 550 M1610 340 L2030 340" stroke="#fffaf0" strokeWidth={12} /><rect x={1580} y={550} width={480} height={26} fill="#c98a4e" {...J} />
      <path d={`M1560 110 Q1660 300 ${1600 + 10 * s_(a * 1.4)} 600 L1530 600 L1520 110 Z`} fill="#e2806a" {...J} />
      {/* estante */}
      <path d="M680 250 L1500 250 L1500 872 L680 872 Z" fill="#8b5a35" {...J} strokeWidth={7} /><path d="M714 282 L1466 282 L1466 850 L714 850 Z" fill="#a86b3c" {...J} />
      {[400, 660].map((y) => <path key={y} d={`M700 ${y} L1480 ${y} L1480 ${y + 30} L700 ${y + 30} Z`} fill="#c98a4e" {...J} />)}
      <path d="M660 232 L1520 232 L1520 262 L660 262 Z" fill="#b9793f" {...J} />
      {[["#4f7397", 740, 92], ["#9ab86a", 786, 80], ["#e2705a", 832, 100], ["#f0c768", 878, 84]].map(([c, x, h]) => <path key={x as number} d={`M${x} 400 L${x} ${400 - (h as number)} L${(x as number) + 40} ${400 - (h as number)} L${(x as number) + 40} 400 Z`} fill={c as string} {...J} />)}
      <g transform="translate(1340 336) scale(0.34)"><FotoVo id="p4sala" /></g>
      <g transform="translate(1090 400)"><path d="M-70 0 Q-96 -96 0 -96 Q96 -96 70 0 Z" fill="#e8a24a" {...J} /><circle cy={-52} r={30} fill="#fffaf0" {...J} /><path d={`M0 -52 L0 -72 M0 -52 L14 -46`} stroke={L} strokeWidth={5} strokeLinecap="round" /></g>
      {[["#8f6bb0", 760, -10], ["#3f7f86", 1360, 0], ["#c46a3a", 1406, 14]].map(([c, x, r]) => <path key={x as number} transform={`rotate(${r} ${x} 850)`} d={`M${x} 850 L${x} 730 L${(x as number) + 42} 730 L${(x as number) + 42} 850 Z`} fill={c as string} {...J} />)}
      <circle cx={900} cy={800} r={46} fill="#e9d6ae" {...J} /><path d="M856 800 Q900 770 944 800 M862 824 Q900 800 938 824" stroke="#b4452f" strokeWidth={7} fill="none" />
      {/* vaso de um lado, controle remoto do outro */}
      <g transform="translate(780 660)"><path d="M-52 -90 L52 -90 L38 0 L-38 0 Z" fill="#c46a3a" {...J} />{[-44, -18, 8, 36].map((dx, i) => <g key={dx}><path d={`M0 -90 Q${dx * 0.5} -130 ${dx + 3 * s_(a * 1.7 + i)} ${-160 - (i % 2) * 26}`} stroke="#6f9a5a" strokeWidth={9} fill="none" strokeLinecap="round" /><ellipse cx={dx + 3 * s_(a * 1.7 + i)} cy={-166 - (i % 2) * 26} rx={20} ry={30} fill="#8fb06c" {...J} transform={`rotate(${dx} ${dx} ${-166 - (i % 2) * 26})`} /></g>)}</g>
      <g transform="translate(1390 660) rotate(-4)"><path d="M-84 -38 L84 -38 Q96 -38 96 -19 Q96 0 84 0 L-84 0 Q-96 0 -96 -19 Q-96 -38 -84 -38 Z" fill="#5a6072" {...J} /><circle cx={-66} cy={-20} r={9} fill="#e2453a" />{[-30, 0, 30, 60].map((x) => <circle key={x} cx={x} cy={-20} r={8} fill="#cfd3dc" />)}</g>
    </g>
  </g>
);
const cena13 = (a: number) => {
  const sopra = M.tua - 0.05, poe = M.estante - 0.12, atchim = M.estante + 0.38, olha = atchim + 0.36;
  const p = Math.max(0, a - poe), inspira = a > sopra - 0.3 && a < sopra, soprando = a >= sopra && a < poe + 0.2, at = a >= atchim && a < olha, sem = a >= olha;
  const pre = a > atchim - 0.18 && a < atchim;
  const sy = at ? 0.9 : pre ? 1.08 : 1;
  return (
    <V>
      <Sala a={a} />
      <ellipse cx={1090} cy={530} rx={220} ry={190} fill="#fff1b8" opacity={0.55 + 0.2 * s_(a * 3)} filter="url(#bri2)" />
      {/* a Bíblia esquecida */}
      <g transform="translate(1090 532) scale(0.52)"><BibliaCapa /></g>
      <g filter="url(#t2)" opacity={1 - 0.85 * suave(a, poe, poe + 0.35)}><g transform="translate(1090 532) scale(1.24) translate(-1090 -556)">
        <path d="M1014 472 Q1024 446 1052 458 Q1074 438 1100 456 Q1132 440 1146 462 Q1176 456 1168 482 Q1150 494 1132 480 Q1112 500 1090 482 Q1066 498 1048 480 Q1022 496 1014 472 Z" fill="#c9bca6" stroke="#8a7a68" strokeWidth={3} />
        {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={1028 + ((i * 41) % 128)} cy={492 + ((i * 67) % 140)} r={2 + (i % 3)} fill="#d8ccb4" />)}
        <path d="M1166 470 L1210 434 M1166 470 L1222 466 M1166 470 L1204 500 M1186 455 Q1196 468 1188 487 M1203 441 Q1218 466 1198 496" stroke="#8a7a68" strokeWidth={2.4} fill="none" />
      </g></g>
      {a > M.fechado - 0.05 && a < sopra && <Brilhos a={a} pts={[[980, 470, 30], [1210, 560, 24], [1060, 420, 20]]} />}
      <g filter="url(#t2)">
        <Ov id="p4o13" a={a} k={1} x={lerp(280, 470, suave(a, C.est, C.est + 0.6))} y={1110} s={2.55} ss={[2 - sy, sy]} passo={a < C.est + 0.6 ? s_(a * 12) : 0}
          expr={at ? "ri" : sem ? "doce" : pre ? "surpresa" : soprando ? "fala" : "surpresa"} boca={soprando ? 0.35 : 0}
          vira={sem ? 0 : 0.6} olho={sem ? [0, 0] : [20, -6]} incl={at ? 16 : pre ? -12 : inspira ? -8 : soprando ? 10 : sem ? -4 : 2}
          maoE={sem ? [-50, -130] : [-62, -74]} maoD={at || pre ? [20, -150] : sem ? [76, -128] : [100, -120]} />
        {soprando && [0, 1, 2, 3].map((i) => { const q = (a * 3.4 + i * 0.25) % 1; return <path key={i} d={`M${650 + q * 300} ${636 - i * 24 - q * 70} q40 ${-14 + i * 6} 78 0`} stroke="#fffaf0" strokeWidth={10} fill="none" strokeLinecap="round" opacity={1 - q * 0.6} />; })}
      </g>
      {p > 0 && <g filter="url(#t2)">{POEIRA.map((d, i) => { const k = 1 - Math.exp(-3.2 * p), x = 1090 + d.x * 0.6 + Math.cos(d.g) * d.v * k * 1.5 - 150 * k, y = 432 + s_(d.g) * d.v * k + 70 * p * p; return <circle key={i} cx={x} cy={y} r={d.r * (0.5 + k)} fill={i % 2 ? "#d9cbb0" : "#c9b999"} stroke="#8a7a68" strokeWidth={2.4} opacity={Math.max(0, 0.95 - p * 0.55)} />; })}</g>}
      {at && <Impacto a={a} de={atchim} x={650} y={620} r={170} n={10} />}
      <Balao x={1060} y={330} w={560} h={190} txt={["*ATCHIM!*"]} tam={110} ponta={[670, 560]} s={a < olha + 0.05 ? salta(a, atchim, 0.18, 2) : 0} rot={-4} />
      {sem && <g filter="url(#t2)" transform={`translate(618 ${lerp(480, 530, k01(a, olha, olha + 0.5))})`}><path d="M0 -28 q22 34 0 48 q-22 -14 0 -48 z" fill="#bfdcea" {...J} strokeWidth={4} /></g>}
    </V>
  );
};

export const PLANOS_4: Plano[] = [
  { de: INI.i2, virada: true, cam: push(1.0, 1.06, 960, 540, 980, 540), cena: cena1 },
  { de: C.kiss, cam: push(1.0, 1.05, 960, 540, 930, 560), cena: cena2 },
  { de: C.jesus, cam: push(1.0, 1.09, 960, 540, 1030, 600), cena: cena3 },
  { de: C.teatro, cam: push(1.0, 1.05, 960, 540, 930, 560), cena: cena4 },
  { de: C.irm, cam: push(1.0, 1.05, 960, 540, 1020, 560), cena: cena5 },
  { de: C.impl, cam: push(1.0, 1.05, 960, 540, 860, 560), cena: cena6 },
  { de: C.manda, cam: push(1.0, 1.06, 960, 540, 930, 520), cena: cena7 },
  { de: C.resp, cam: push(1.0, 1.06, 960, 540, 1060, 540), cena: cena8 },
  { de: C.nao, cam: push(1.0, 1.05), tremor: (a) => tremor(a, [M.nao + 0.06], 16, 0.36), cena: cena9 },
  { de: C.moises, cam: push(1.0, 1.06, 960, 540, 880, 520), cena: cena10 },
  { de: C.prof, cam: push(1.0, 1.04, 960, 540, 960, 540), cena: cena11 },
  { de: C.env, cam: push(1.0, 1.06, 960, 540, 1040, 520), cena: cena12 },
  { de: C.est, cam: push(1.04, 1.2, 960, 540, 900, 540), cena: cena13 },
];
export const APOIO_4: Ap[] = [
  { t: INI.i2 + 0.15, txt: "E ELES, *LEMBRAM* DA GENTE?", ate: C.kiss }, { t: M.jesus - 0.05, txt: "JESUS *CONTOU* UMA HISTÓRIA" }, { t: M.do - 0.05, txt: "DO OUTRO LADO, ELE *LEMBRAVA*" }, { t: M.cinco - 0.05, txt: "DOS *CINCO IRMÃOS*" },
  { t: M.implorou - 0.05, txt: "E AINDA *IMPLOROU*" }, { t: M.resposta - 0.05, txt: "A RESPOSTA DE *ABRAÃO*" }, { t: M.eles - 0.05, txt: "ELES TÊM *MOISÉS E OS PROFETAS*" }, { t: M.que - 0.05, txt: "É SÓ *ABRIR E ESCUTAR*" },
  { t: M.recado - 0.05, txt: "O RECADO JÁ TAVA *ESCRITO*" }, { t: M.ta - 0.05, txt: "E TÁ *FECHADO* NA TUA ESTANTE" },
];
export const SFX_4: Sfx[] = [
  { t: M.e - 0.05, sfx: "pagina", forca: 0.5 }, { t: C.kiss, sfx: "pagina", forca: 0.45 }, { t: M.lembram + 0.12, sfx: "pop", forca: 0.35 }, { t: M.rico - 0.15, sfx: "livro_abre", forca: 0.5 },
  { t: C.teatro, sfx: "pagina", forca: 0.4 }, { t: M.lembrava, sfx: "pop", forca: 0.3 },
  ...[0, 1, 2, 3, 4].map((i) => ({ t: M.cinco - 0.05 + i * 0.14, sfx: "pop", forca: 0.3 })),
  { t: C.impl, sfx: "whoosh", forca: 0.3 }, { t: M.manda - 0.04, sfx: "whoosh", forca: 0.4 }, { t: M.lucas - 0.05, sfx: "pagina", forca: 0.3 },
  { t: M.nao + 0.06, sfx: "tum", forca: 0.6 }, { t: M.nao + 0.06, sfx: "carimbo_forte", forca: 0.5 },
  { t: M.moises - 0.04, sfx: "impacto_luz", forca: 0.35 }, { t: M.profetas - 0.1, sfx: "whoosh", forca: 0.35 }, { t: M.que - 0.04, sfx: "pop", forca: 0.45 },
  { t: C.env, sfx: "asas", forca: 0.35 }, { t: M.escrito - 0.1, sfx: "coral_brilho", forca: 0.45 }, { t: M.tua - 0.05, sfx: "vento_seco", forca: 0.3 }, { t: M.estante - 0.12, sfx: "pano", forca: 0.45 }, { t: M.estante + 0.38, sfx: "boing", forca: 0.35 }, { t: M.estante + 0.8, sfx: "risadinha", forca: 0.3 },
];
void MASC; void D; void J;
