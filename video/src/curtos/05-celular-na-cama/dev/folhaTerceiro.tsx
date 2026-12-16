// Folha de verificação do elenco_terceiro (Terceiro, raposinhas, Jó e objetos). Composição: FolhaTerceiro (3 quadros).
// uso (na pasta video/): ENTRY=src/curtos/05-celular-na-cama/dev/folhaTerceiro.tsx node tools/stills.mjs FolhaTerceiro <prefixo> 0,1,2 1
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { TintaDefs, FONTE } from "../../../estilo/tintaPapel";
import { Defs2 } from "../../../estilo/v2/base";
import {
  Terceiro, Raposinha, Jo, JO, CelularMao, RelogioDigital, BibliaDourada, InterrogacaoDourada, LuzDeus, Alianca, OculosAlianca, Cordao3, Uvas, Videira,
  Coracao, Calor, Gelo, PlacaEnquete, BalaoComentario, CarimboSelo, FitaMetrica, Relogio10, Ampulheta, Tesoura, NuvemBriga, AviaoPapel, Zzz, SeloNotif,
} from "../elenco_terceiro";
import type { TerceiroProps } from "../elenco_terceiro";
import { Pessoa2 } from "../../../estilo/v2/pessoa2";

const L = "#3b2416";
const Rot: React.FC<{ x: number; y: number; t: string; cor?: string }> = ({ x, y, t, cor = L }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={30} fill={cor} fontFamily={FONTE.corrido}>{t}</text>
);
const V: React.FC<{ x: number; y: number; s?: number; children: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#t2)">{children}</g>
);

// ---------- quadro 0: o Terceiro
const TER: [number, number, Omit<TerceiroProps, "id">, string][] = [
  [180, 470, { expr: "maroto", maoD: [104, -250] }, "maroto"],
  [540, 470, { expr: "sonso", maoE: [-30, -210], maoD: [30, -210] }, "sonso"],
  [900, 470, { expr: "bravo", maoE: [-110, -110], maoD: [110, -110] }, "bravo"],
  [180, 870, { expr: "abandonado" }, "abandonado"],
  [540, 870, { expr: "dormindo", touca: true, a: 0.6, carrega: true }, "dormindo + touca"],
  [900, 870, { expr: "susto", maoE: [-120, -250], maoD: [120, -250] }, "susto"],
  [180, 1270, { expr: "feliz", maoD: [110, -280], passo: 0.5 }, "feliz"],
  [540, 1270, { expr: "esforco", maoE: [-50, -330], maoD: [50, -330] }, "esforco"],
  [900, 1270, { expr: "maroto", brilho: 1, pisca: 1 }, "brilho + pisca"],
];

const Q0: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#2b3150" />
    <rect width={1080} height={1920} y={1340} fill="#efe3c8" />
    {TER.map(([x, y, p, nome], i) => (
      <g key={nome}>
        <V x={x} y={y} s={0.95}><Terceiro id={`t${i}`} {...p} /></V>
        <Rot x={x} y={y + 50} t={nome} cor="#f6edd8" />
      </g>
    ))}
    {/* sentado num banquinho */}
    <g transform="translate(150 1620)">
      <V x={0} y={0} s={0.9}>
        <rect x={-80} y={0} width={160} height={24} rx={8} fill="#b47543" stroke={L} strokeWidth={4} />
        <path d="M-60 24 L-66 150 M60 24 L66 150" stroke={L} strokeWidth={14} strokeLinecap="round" />
        <path d="M-60 24 L-66 150 M60 24 L66 150" stroke="#8a5631" strokeWidth={7} strokeLinecap="round" />
        <Terceiro id="ts" expr="susto" pernas="sentado" />
      </V>
      <Rot x={0} y={190} t="sentado" />
    </g>
    {/* deitado (vista de cima) no travesseiro */}
    <g transform="translate(420 1700)">
      <V x={0} y={0} s={0.8}>
        <rect x={-150} y={-120} width={300} height={160} rx={60} fill="#fbf2de" stroke={L} strokeWidth={4} />
        <Terceiro id="td" expr="dormindo" pernas="deitado" touca a={1.2} />
      </V>
      <Rot x={0} y={160} t="deitado + touca" />
    </g>
    {/* esticado (puxado pela perna) */}
    <g transform="translate(700 1880)">
      <V x={0} y={0} s={0.62}><Terceiro id="te" expr="esforco" estica={2} maoE={[-40, -600]} maoD={[40, -600]} /></V>
      <Rot x={110} y={-20} t="estica 2" />
    </g>
    {/* amassado + fio na tomada */}
    <g transform="translate(940 1840)">
      <V x={0} y={0} s={0.7}><Terceiro id="ta" expr="abandonado" estica={0.7} fioAte={[150, -60]} carrega /></V>
      <V x={105} y={-42} s={0.7}><rect x={-26} y={-34} width={52} height={68} rx={10} fill="#fbf2de" stroke={L} strokeWidth={4} /></V>
      <Rot x={0} y={-270} t="amassa 0.7 + fioAte" />
    </g>
  </g>
);

// ---------- quadro 1: raposinhas + Jó
const Q1: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#efe3c8" />
    <V x={250} y={420} s={1.4}><Raposinha id="r1" pose="corre" selo="1" a={0.05} /></V>
    <Rot x={250} y={470} t="corre (selo 1)" />
    <V x={760} y={420} s={1.4}><Raposinha id="r2" pose="morde" boca={0.8} selo="3" seed={2} objBoca={<g transform="translate(-6 -6) scale(0.55)"><Uvas /></g>} /></V>
    <Rot x={760} y={470} t="morde + uvas (selo 3)" />
    <V x={250} y={830} s={1.4}><Raposinha id="r3" pose="foge" selo="9+" seed={3} a={0.2} /></V>
    <Rot x={250} y={880} t="foge (9+)" />
    <V x={760} y={830} s={1.4}><Raposinha id="r4" pose="senta" selo="9+" seed={4} /></V>
    <Rot x={760} y={880} t="senta travessa" />
    <V x={170} y={1180} s={1.1}><Raposinha id="r5" pose="senta" expr="feliz" selo="1" seed={5} /></V>
    <V x={440} y={1180} s={1.1}><Raposinha id="r6" pose="senta" expr="susto" selo="3" seed={6} /></V>
    <V x={760} y={1180} s={1.1}><Raposinha id="r7" pose="morde" expr="mastiga" boca={0.5} selo="1" seed={7} /></V>
    <Rot x={440} y={1230} t="feliz · susto · mastiga" />
    <V x={250} y={1760} s={1.05}><Jo id="jo1" joinha maoNoPeito /></V>
    <Rot x={250} y={1810} t="Jo joinha" />
    <V x={560} y={1760} s={1.05}><Pessoa2 id="jo2" {...JO} expr="fala" maoD={[96, -250]} dedoD /></V>
    <Rot x={560} y={1810} t="{...JO} fala" />
    <g transform="translate(860 1560)">
      <V x={0} y={0}><SeloNotif txt="9+" r={40} /></V>
      <V x={0} y={150}><Zzz a={0.5} s={1.3} /></V>
    </g>
  </g>
);

// ---------- quadro 2: objetos
const Q2: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#efe3c8" />
    <rect width={1080} height={300} fill="#2b3150" />
    <V x={90} y={150}><CelularMao rola={30} brilho={0.6} /></V>
    <V x={200} y={150}><CelularMao id="cm2" rola={60} paleta="rosa" /></V>
    <V x={380} y={240} s={0.9}><RelogioDigital txt="23:47" /></V>
    <V x={590} y={240} s={0.9}><RelogioDigital txt="06:30" cor="#7fd3ff" pisca /></V>
    <V x={870} y={160} s={0.55}><LuzDeus a={1} /></V>

    <V x={200} y={460} s={0.9}><BibliaDourada a={0.7} titulo="CÂNTICOS" /></V>
    <V x={520} y={430} s={0.85}><InterrogacaoDourada a={0.5} /></V>
    <V x={720} y={420}><Alianca r={56} a={0.3} /></V>
    <V x={930} y={420}><Alianca r={50} desenha={0.6} /></V>
    <V x={830} y={540} s={0.9}><OculosAlianca r={40} a={0.4} /></V>

    <V x={540} y={660}><Cordao3 tranca={0} larg={820} /></V>
    <V x={540} y={800}><Cordao3 tranca={0.5} larg={820} /></V>
    <V x={540} y={910}><Cordao3 tranca={1} larg={820} /></V>
    <V x={540} y={1010}><Cordao3 tranca={1} larg={820} puxa={1} a={0.3} /></V>

    <V x={90} y={1090} s={0.8}><Uvas /></V>
    <V x={210} y={1090} s={0.8}><Uvas comido={0.5} seed={3} /></V>
    <V x={340} y={1150} s={0.5}><Tesoura abre={0.5} /></V>
    <V x={340} y={1260} s={0.5}><Tesoura abre={0.15} quebrada={1} /></V>
    <V x={600} y={1170} s={0.5}><NuvemBriga a={0.1} /></V>
    <V x={860} y={1150} s={0.55}><Relogio10 k={0.7} /></V>
    <V x={990} y={1170} s={0.5}><Ampulheta k={0.4} a={0.3} /></V>

    <V x={230} y={1560} s={0.6}><Videira a={0.2} /></V>
    <V x={560} y={1560} s={0.6}><Videira murcha={1} comido={[0.3, 0.7, 0.5]} /></V>
    <V x={800} y={1360} s={0.7}><Coracao /></V>
    <V x={900} y={1440}><Calor a={0.4} n={3} larg={90} alt={140} /></V>
    <V x={980} y={1340}><Gelo r={22} n={4} /></V>
    <V x={860} y={1530} s={0.6}><AviaoPapel rastro /></V>

    <V x={300} y={1660} s={0.62}><PlacaEnquete txt={"QUEM DORME\nDO SEU LADO"} icone="coracao" marcado={1} /></V>
    <V x={300} y={1770} s={0.62}><PlacaEnquete txt="A TELA" icone="celular" destaque={1} /></V>
    <V x={810} y={1640} s={0.5}><BalaoComentario a={0} /></V>
    <V x={700} y={1860} s={0.42}><CarimboSelo txt="NÃO É ELE" /></V>
    <V x={960} y={1830} s={0.36}><CarimboSelo txt={"NÃO É\nPECADO"} cor="#3f7a52" forma="redondo" rot={8} /></V>
    <V x={300} y={1880} s={0.4}><FitaMetrica larg={560} txt="10 m" /></V>
  </g>
);

const Folha: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#efe3c8" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <TintaDefs />
        <Defs2 />
        {f === 0 ? <Q0 /> : f === 1 ? <Q1 /> : <Q2 />}
      </svg>
    </AbsoluteFill>
  );
};

registerRoot(() => <Composition id="FolhaTerceiro" component={Folha} durationInFrames={3} fps={30} width={1080} height={1920} />);
