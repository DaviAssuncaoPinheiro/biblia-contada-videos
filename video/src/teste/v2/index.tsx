// Teste do ESTILO v2: folhas de comparação (um quadro por folha).
//   node tools/stills.mjs TesteV2 /caminho/v2_ 0,1,2,3 1
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COR, FONTE, PapelPorCima, TintaDefs } from "../../estilo/tintaPapel";
import { JESUS, Ovelha, Pessoa } from "../../estilo/personagens";
import { Defs2, T2 } from "../../estilo/v2/base";
import { Arvore2, Barco2, Caminho2, Casa2, Ceu2, Cipreste2, Estrelas2, Flores2, Fogueira2, Lua2, Morro2, Muralha2, Nuvem2, Ondas2, Palmeira2, Passaros2, Pedra2, Sol2, Tenda2, Tufos, Vila2 } from "../../estilo/v2/cenario2";
import { Lamparina2, Ovelha2, Pergaminho2 } from "../../estilo/v2/ovelha2";
import { ABRAAO2, ANJO2, CRIANCA2, DAVI2, ESTER2, Harpa2, JESUS2, MARIA2, MARTA2, MOISES2, PEDRO2, PROFETA2, Pao2, Peixe2, Pessoa2, REI2, Tabuas2 } from "../../estilo/v2/pessoa2";

export const Rotulo: React.FC<{ x: number; y: number; t: string; tam?: number; cor?: string; rot?: number; fundo?: string }> = ({ x, y, t, tam = 44, cor = T2, rot = -2, fundo = COR.papelClaro }) => {
  const w = t.length * tam * 0.5 + tam, h = tam * 1.35;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} filter="url(#tintaFixa)">
      <path d={`M${-w / 2 - 4} ${-h / 2 + 3} L${w / 2 + 2} ${-h / 2 - 2} L${w / 2 + 5} ${h / 2 + 1} L${-w / 2 - 2} ${h / 2 + 4} Z`} fill={fundo} stroke={T2} strokeWidth={4.5} strokeLinejoin="round" />
      <text x={0} y={tam * 0.36} fontFamily={FONTE.titulo} fontSize={tam} fill={cor} textAnchor="middle" letterSpacing={1}>{t}</text>
    </g>
  );
};
const Mao: React.FC<{ x: number; y: number; t: string; tam?: number }> = ({ x, y, t, tam = 40 }) => (
  <text x={x} y={y} fontFamily={FONTE.mao} fontSize={tam} fill={T2} textAnchor="middle">{t}</text>
);

const Quadro: React.FC<{ children: React.ReactNode; fundo?: string }> = ({ children, fundo = COR.papel }) => (
  <AbsoluteFill style={{ background: fundo }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <TintaDefs ferver={false} /><Defs2 />
      {children}
      <PapelPorCima />
    </svg>
  </AbsoluteFill>
);

const FolhaOvelha: React.FC = () => (
  <Quadro>
    <Rotulo x={250} y={90} t="HOJE" tam={52} />
    <Rotulo x={840} y={90} t="NOVA" tam={64} cor={COR.verm} rot={2} />
    <g transform="translate(250 800) scale(1.6)" filter="url(#tintaFixa)"><Ovelha expr="feliz" cajado id="ant" /></g>
    <path d="M450 560 C490 540 530 540 570 556 M546 534 L572 557 L540 574" stroke={T2} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#tintaFixa)" />
    <g transform="translate(840 900) scale(2.5)" filter="url(#t2)"><Ovelha2 id="nv" expr="feliz" cajado maoD={[78, -96]} /></g>
    {([
      ["triste", 1300, 330, { expr: "triste", orelha: 1 }],
      ["rindo", 1540, 330, { expr: "ri", maoE: [-86, -150], maoD: [86, -150] }],
      ["espanto", 1780, 330, { expr: "surpresa", reacao: true, maoE: [-88, -118], maoD: [88, -124] }],
      ["chorando", 1300, 660, { expr: "chora", lagrima: 0.6, orelha: 1, incl: -4 }],
      ["orando", 1540, 660, { expr: "reza", maoE: [-10, -100], maoD: [10, -100], incl: 5 }],
      ["firme", 1780, 660, { expr: "firme", maoD: [84, -150] }],
      ["andando", 1300, 990, { expr: "feliz", vira: 0.9, passo: 1, cajado: true, maoD: [76, -96], maoE: [-60, -58] }],
      ["lendo (como no perfil)", 1660, 990, { expr: "feliz", sentada: true, cajado: true, maoE: [-52, -62], maoD: [52, -62], objPeito: <g transform="translate(0 -66)"><Pergaminho2 w={100} h={80} /></g>, objFrente: <g transform="translate(0 0) scale(0.9)"><Lamparina2 /></g> }],
    ] as [string, number, number, any][]).map(([nome, x, y, p], i) => (
      <g key={i}>
        <g transform={`translate(${x} ${y}) scale(0.84)`} filter="url(#t2)"><Ovelha2 id={`g${i}`} {...p} /></g>
        <Mao x={x} y={y + 44} t={nome} tam={36} />
      </g>
    ))}
  </Quadro>
);

const FolhaElenco: React.FC = () => (
  <Quadro>
    {([
      ["Jesus", { ...JESUS2, maoD: [92, -176], expr: "calmo" }, 1],
      ["Maria", { ...MARIA2, expr: "sorri", maoE: [-12, -190], maoD: [12, -190] }, 1],
      ["Pedro", { ...PEDRO2, expr: "fala", maoD: [84, -150], objD: <Peixe2 /> }, 1],
      ["Moisés", { ...MOISES2, expr: "firme", maoE: [-30, -170], objE: <Tabuas2 />, maoD: [78, -150], cajado: true }, 1],
      ["Davi", { ...DAVI2, expr: "sorri", maoE: [-40, -160], objE: <Harpa2 />, maoD: [10, -170] }, 0.86],
      ["Ester", { ...ESTER2, expr: "calmo" }, 1],
      ["Abraão", { ...ABRAAO2, expr: "espanto", maoD: [96, -262], cajado: false, vira: 0.6 }, 1],
      ["profeta", { ...PROFETA2, expr: "clama", maoE: [-112, -300], maoD: [112, -300] }, 1],
      ["rei", { ...REI2, expr: "firme", maoD: [80, -170] }, 1],
      ["Marta", { ...MARTA2, expr: "triste", maoD: [34, -196], vira: -0.6 }, 1],
      ["anjo", { ...ANJO2, expr: "sorri", maoE: [-90, -190], maoD: [90, -190] }, 1],
      ["criança", { ...CRIANCA2, expr: "sorri", maoD: [84, -230], objD: <Pao2 /> }, 0.7],
    ] as [string, any, number][]).map(([nome, p, k], i) => {
      const x = 170 + (i % 6) * 316, y = i < 6 ? 510 : 1004;
      return (
        <g key={i}>
          <g transform={`translate(${x} ${y}) scale(${1.02 * k})`} filter="url(#t2)"><Pessoa2 id={`e${i}`} {...p} /></g>
          <Mao x={x} y={y + 42} t={nome} tam={34} />
        </g>
      );
    })}
  </Quadro>
);

const FolhaJesus: React.FC = () => (
  <Quadro>
    <Rotulo x={230} y={90} t="HOJE" tam={52} />
    <Rotulo x={800} y={84} t="NOVO" tam={64} cor={COR.verm} rot={2} />
    <g transform="translate(230 880) scale(1.5)" filter="url(#tintaFixa)"><Pessoa id="ja" {...JESUS} /></g>
    <path d="M420 560 C460 540 500 540 540 556 M516 534 L542 557 L510 574" stroke={T2} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#tintaFixa)" />
    <g transform="translate(800 990) scale(2.12)" filter="url(#t2)"><Pessoa2 id="jn" {...JESUS2} maoD={[88, -178]} /></g>
    {([
      ["acolhendo", 1330, 520, { expr: "sorri", maoE: [-104, -196], maoD: [104, -196] }],
      ["chorando", 1670, 520, { expr: "chora", lagrima: 0.5, incl: -5, maoD: [22, -214] }],
      ["ensinando", 1330, 1004, { expr: "fala", maoD: [96, -250], dedoD: true }],
      ["orando", 1670, 1004, { expr: "olhos-fechados", maoE: [-12, -196], maoD: [12, -196], incl: 5 }],
    ] as [string, number, number, any][]).map(([nome, x, y, p], i) => (
      <g key={i}>
        <g transform={`translate(${x} ${y}) scale(1.02)`} filter="url(#t2)"><Pessoa2 id={`j${i}`} {...JESUS2} {...p} /></g>
        <Mao x={x} y={y + 42} t={nome} tam={34} />
      </g>
    ))}
  </Quadro>
);

const FolhaPoses: React.FC = () => (
  <Quadro>
    {([
      ["acenando", { expr: "feliz", maoD: [96, -156] }],
      ["apontando", { expr: "fala", vira: 0.8, maoD: [112, -120] }],
      ["andando", { expr: "feliz", vira: 0.9, passo: 1, cajado: true, maoD: [78, -96], maoE: [-64, -56] }],
      ["lendo (como no perfil)", { expr: "feliz", sentada: true, cajado: true, maoE: [-52, -62], maoD: [52, -62], objPeito: <g transform="translate(0 -66)"><Pergaminho2 w={100} h={80} /></g>, objFrente: <g transform="translate(0 0) scale(0.9)"><Lamparina2 /></g> }],
      ["com a lamparina", { expr: "doce", maoD: [88, -104], objD: <g transform="translate(0 -4) scale(0.8)"><Lamparina2 /></g> }],
      ["orando", { expr: "reza", maoE: [-10, -100], maoD: [10, -100], incl: 5 }],
      ["explicando", { expr: "fala", maoE: [-96, -132], maoD: [96, -132] }],
      ["com medo", { expr: "medo", maoE: [-44, -150], maoD: [44, -150], orelha: 1, reacao: true }],
    ] as [string, any][]).map(([nome, p], i) => {
      const x = 250 + (i % 4) * 474, y = i < 4 ? 488 : 996;
      return (
        <g key={i}>
          <g transform={`translate(${x} ${y}) scale(1.36)`} filter="url(#t2)"><Ovelha2 id={`p${i}`} {...p} /></g>
          <Mao x={x} y={y + 46} t={nome} tam={38} />
        </g>
      );
    })}
  </Quadro>
);

const Legenda: React.FC<{ t: string; cor?: string }> = ({ t, cor = T2 }) => <text x={60} y={78} fontFamily={FONTE.mao} fontSize={46} fill={cor}>{t}</text>;

/** CENÁRIO 1: pasto de manhã (quadro de abertura: ovelha grande de frente, céu claro) */
const CenaPasto: React.FC = () => (
  <Quadro>
    <Ceu2 tipo="dia" />
    <g filter="url(#t2)">
      <Sol2 x={1560} y={230} r={84} />
      <Nuvem2 x={330} y={230} s={1.7} /><Nuvem2 x={1060} y={150} s={1.1} espelha /><Nuvem2 x={1790} y={470} s={1} op={0.9} />
      <Passaros2 pts={[[620, 330, 1], [690, 300, 0.8], [1240, 380, 0.7]]} />
      <Morro2 longe cor="#c6dccd" d="M-20 640 C200 560 420 560 640 620 C860 560 1120 540 1340 610 C1560 560 1760 570 1940 620 L1940 820 L-20 820 Z" />
      <Morro2 cor="#b7d08e" d="M-20 770 C300 690 620 700 900 750 C1200 700 1600 690 1940 740 L1940 920 L-20 920 Z" />
      <Vila2 x={380} y={722} s={0.7} />
      <Cipreste2 x={170} y={748} s={0.8} longe /><Cipreste2 x={590} y={730} s={0.9} longe />
      <Arvore2 x={1500} y={760} s={0.72} seed={5} longe /><Arvore2 x={1720} y={790} s={0.95} seed={9} />
      <Morro2 id="pch" cor="#a6c478" d="M-20 890 C400 840 1000 860 1940 870 L1940 1100 L-20 1100 Z">
        <Caminho2 d="M760 1100 C800 1000 900 930 1060 876 L1180 876 C1120 940 1140 1020 1200 1100 Z" />
      </Morro2>
      <Arvore2 x={190} y={960} s={1.25} seed={11} />
      <Pedra2 x={520} y={1010} s={1.1} /><Pedra2 x={1530} y={960} s={0.8} />
      <Tufos pts={[[400, 940], [640, 1040, 1.2], [1380, 1000, 1.1], [1640, 1050, 1.3], [1840, 940, 1]]} />
      <Flores2 pts={[[470, 1050, 1.4], [540, 1070, 1.2], [1440, 1050, 1.4], [1500, 1076, 1.2], [1760, 1010, 1.3], [1830, 1060, 1.4], [340, 1010, 1.1]]} />
      <g transform="translate(960 1056) scale(2.2)"><Ovelha2 id="cp" expr="feliz" cajado maoD={[78, -96]} maoE={[-98, -150]} /></g>
    </g>
    <Legenda t="cenário 1 · pasto de manhã" />
  </Quadro>
);

/** CENÁRIO 2: mar da Galileia no fim da tarde */
const CenaMar: React.FC = () => (
  <Quadro>
    <Ceu2 tipo="tarde" />
    <g filter="url(#t2)">
      <Sol2 x={1400} y={548} r={96} n={16} />
      <Nuvem2 x={420} y={210} s={1.5} cor="#fff3e2" /><Nuvem2 x={1120} y={160} s={1} cor="#fff3e2" espelha /><Nuvem2 x={1760} y={260} s={1.2} cor="#fff3e2" />
      <Passaros2 pts={[[820, 300, 1], [890, 270, 0.8], [960, 320, 0.7]]} />
      <Morro2 longe cor="#c8b3c6" d="M-20 590 C300 520 700 540 1000 570 C1300 520 1700 510 1940 560 L1940 700 L-20 700 Z" />
      <Morro2 id="mar" cor="#86b4c6" d="M-20 640 L1940 640 L1940 960 L-20 960 Z">
        <path d="M1280 640 L1520 640 L1620 960 L1180 960 Z" fill="#fbe2a0" opacity={0.42} />
        <Ondas2 pts={[[200, 700, 1], [620, 690, 0.8], [980, 720, 1], [1400, 700, 1], [1760, 690, 0.9], [380, 790, 1.2], [840, 810, 1.2], [1560, 800, 1.2], [1100, 880, 1.3], [300, 880, 1.3], [1800, 890, 1.3]]} />
      </Morro2>
      <Barco2 x={1220} y={790} s={1.15}>
        <g transform="translate(-70 60) scale(0.9)"><Pessoa2 id="mp" {...PEDRO2} expr="espanto" maoE={[-90, -200]} maoD={[90, -196]} vira={-0.7} /></g>
      </Barco2>
      <Ondas2 pts={[[1090, 822, 1.2], [1340, 826, 1.2]]} />
      <Morro2 cor="#ecd6a2" d="M-20 930 C400 870 900 900 1300 925 C1600 940 1800 925 1940 915 L1940 1100 L-20 1100 Z" />
      <Palmeira2 x={150} y={990} s={1.25} />
      <Pedra2 x={1500} y={1010} s={1.2} /><Pedra2 x={1720} y={980} s={0.8} cor="#d9c9a6" />
      <Tufos pts={[[300, 1000, 1.1], [1620, 1050, 1.2], [1860, 990, 1]]} cor="#7a8a52" />
      <g transform="translate(560 1036) scale(1.22)"><Pessoa2 id="mj" {...JESUS2} expr="sorri" vira={0.7} maoD={[104, -206]} /></g>
      <g transform="translate(860 1052) scale(1.02)"><Ovelha2 id="mo" expr="surpresa" vira={0.9} reacao maoD={[92, -110]} /></g>
    </g>
    <Legenda t="cenário 2 · mar da Galileia, fim de tarde" />
  </Quadro>
);

/** CENÁRIO 3: noite no deserto */
const CenaNoite: React.FC = () => (
  <Quadro fundo="#1b2445">
    <Ceu2 tipo="noite" />
    <Estrelas2 n={110} seed={7} />
    <g filter="url(#t2)">
      <Lua2 x={1580} y={210} r={74} />
      <Morro2 longe cor="#3b4877" d="M-20 700 C300 620 600 640 900 690 C1200 640 1600 620 1940 680 L1940 860 L-20 860 Z" />
      <Morro2 cor="#56608f" d="M-20 820 C400 760 800 780 1200 810 C1500 790 1760 780 1940 800 L1940 1100 L-20 1100 Z" />
      <Palmeira2 x={1760} y={900} s={1.1} espelha />
      <Tenda2 x={330} y={900} s={1.25} /><Tenda2 x={660} y={850} s={0.8} cor="#d9bd8a" cor2="#8f6b4a" />
      <g style={{ mixBlendMode: "multiply" }}><rect x={0} y={640} width={1920} height={440} fill="#7f8cc4" opacity={0.5} /></g>
      <Fogueira2 x={930} y={990} s={1.1} />
      <Pedra2 x={800} y={1010} s={0.7} cor="#a39a9a" /><Pedra2 x={1070} y={1016} s={0.6} cor="#a39a9a" />
      <g transform="translate(1250 1010) scale(1.2)"><Pessoa2 id="na" {...ABRAAO2} expr="espanto" vira={0.5} incl={-8} maoD={[100, -270]} dedoD cajado={false} /></g>
      <g transform="translate(1500 1036) scale(1)"><Ovelha2 id="no" expr="surpresa" vira={0.6} incl={-8} olhar={[2, -3]} /></g>
    </g>
    <Legenda t="cenário 3 · noite no deserto" cor="#fdf3cf" />
  </Quadro>
);

/** CENÁRIO 4: porta da cidade */
const CenaCidade: React.FC = () => (
  <Quadro>
    <Ceu2 tipo="aurora" />
    <g filter="url(#t2)">
      <Sol2 x={330} y={300} r={74} />
      <Nuvem2 x={900} y={180} s={1.4} /><Nuvem2 x={1640} y={240} s={1.1} espelha />
      <Morro2 longe cor="#d9d2bb" d="M-20 680 C400 620 900 640 1300 660 C1600 640 1800 650 1940 670 L1940 860 L-20 860 Z" />
      <Muralha2 x={1160} y={760} s={1.5} longe={false} />
      <Palmeira2 x={420} y={800} s={0.95} /><Palmeira2 x={1800} y={810} s={1.05} espelha />
      <Morro2 id="cch" cor="#ead9ae" d="M-20 790 C500 760 1400 760 1940 790 L1940 1100 L-20 1100 Z">
        <Caminho2 cor="#f6ebcb" d="M700 1100 C860 960 1040 840 1130 770 L1200 770 C1260 860 1420 980 1560 1100 Z" />
      </Morro2>
      <Casa2 x={60} y={900} w={250} h={210} /><Casa2 x={1560} y={920} w={220} h={180} cor="#f6e8c6" />
      <Pedra2 x={470} y={1000} s={0.9} /><Tufos pts={[[380, 960, 1], [1480, 1010, 1.1]]} cor="#7a8a52" />
      <g transform="translate(700 1010) scale(1.05)"><Pessoa2 id="cm" {...MARTA2} expr="sorri" vira={0.5} maoD={[70, -170]} objD={<Pao2 />} /></g>
      <g transform="translate(900 1030) scale(0.74)"><Pessoa2 id="cc" {...CRIANCA2} expr="sorri" maoE={[-84, -230]} maoD={[84, -230]} /></g>
      <g transform="translate(1160 1020) scale(1.1)"><Pessoa2 id="cr" {...REI2} expr="calmo" vira={-0.5} maoD={[80, -170]} /></g>
      <g transform="translate(1400 1046) scale(1)"><Ovelha2 id="co" expr="doce" vira={-0.8} maoE={[-96, -150]} /></g>
    </g>
    <Legenda t="cenário 4 · porta da cidade" />
  </Quadro>
);

export const FOLHAS_V2 = 8;
export const TesteV2: React.FC = () => {
  const f = useCurrentFrame();
  if (f === 1) return <FolhaPoses />;
  if (f === 2) return <FolhaElenco />;
  if (f === 3) return <FolhaJesus />;
  if (f === 4) return <CenaPasto />;
  if (f === 5) return <CenaMar />;
  if (f === 6) return <CenaNoite />;
  if (f === 7) return <CenaCidade />;
  return <FolhaOvelha />;
};
