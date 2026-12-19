// Folha de verificação do ELENCO DAS PORTAS do curto 09 (elenco_portas.tsx + quadro0.tsx). Composição: FolhaPortas (mudo, 1080×1920, 1 quadro por página).
//   0 = QUADRO 0 completo (cena + câmera 1,04 + placa)          1 = Sombra em todas as poses
//   2 = PortaClose abre 0 · .5 · 1 (mão, fumaça, olhos)          3 = Cúpula: impacto + buraco de porta com o pé de fumaça no vão
//   4 = OlhosNoEscuro 7 pares + SombraRasteja                    5 = RastreadorPortas (estados) + Letreiro9 + CarimboRef
// uso (na pasta video/): ENTRY=src/curtos/09-portas/dev/folhaPortas.tsx node tools/stills.mjs FolhaPortas <prefixo> 0,1,2,3,4,5 0.5
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { COR, TintaDefs } from "../../../estilo/tintaPapel";
import { Defs2 } from "../../../estilo/v2/base";
import {
  CASA9, CarimboRef, CupulaLuz, ExteriorCasa9, FumacaRoxa, Letreiro9, OlhosNoEscuro, PortaClose, RastreadorPortas, Sombra, SombraRasteja, SOMBRA_REF,
} from "../elenco_portas";
import type { PoseSombra } from "../elenco_portas";
import { CenaQuadro0, PlacaQuadro0 } from "../quadro0";

const L = "#3b2416";
const A = 1.3; // tempo fixo das folhas
const Txt: React.FC<{ x: number; y: number; t: string; tam?: number; cor?: string }> = ({ x, y, t, tam = 28, cor = L }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={tam} fill={cor} fontFamily="sans-serif" fontWeight={600}>{t}</text>
);
const at = (x: number, y: number, el: React.ReactNode, s = 1) => <g transform={`translate(${x} ${y}) scale(${s})`}>{el}</g>;
/** câmera igual à da montagem (zoom z em volta de (x,y), com trava nas bordas) */
const cam = (z: number, x: number, y: number, el: React.ReactNode) => {
  const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z);
  const cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z);
  return <g transform={`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`}>{el}</g>;
};
const Painel: React.FC<{ x: number; y: number; w: number; children: React.ReactNode }> = ({ x, y, w, children }) => (
  <g>
    <svg x={x} y={y} width={w} height={(w * 1920) / 1080} viewBox="0 0 1080 1920">{children}</svg>
    <rect x={x} y={y} width={w} height={(w * 1920) / 1080} fill="none" stroke={L} strokeWidth={4} />
  </g>
);
const Claro: React.FC<{ y: number; t: string; tam?: number }> = ({ y, t, tam }) => <Txt x={540} y={y} t={t} cor="#fdf3cf" tam={tam} />;

// ------------------------------------------------------------------ 0 · quadro 0
const Quadro0: React.FC = () => (
  <g>
    {cam(CASA9.cam.z0, CASA9.cam.x, CASA9.cam.y, <CenaQuadro0 a={0} />)}
    <PlacaQuadro0 a={0} />
  </g>
);

// ------------------------------------------------------------------ 1 · poses da Sombra
const POSES: [PoseSombra, Partial<React.ComponentProps<typeof Sombra>>][] = [
  ["pe", {}], ["golpe", { garra: 1 }], ["espia", {}], ["estende", { garra: 0.5 }], ["ri", {}], ["recua", { queimada: 1 }], ["rasteja", {}],
];
const Poses: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#26304f" />
    <rect y={1240} width={1080} height={680} fill="#1f2844" />
    {POSES.map(([p, extra], i) => {
      const col = i % 3, lin = Math.floor(i / 3);
      const x = 190 + col * 350, y = 560 + lin * 520;
      const ref = SOMBRA_REF.garra[p];
      const s = 0.62;
      return (
        <g key={p}>
          {at(x, y, <Sombra a={A + i * 0.37} pose={p} s={s} id={`sp${i}`} {...extra} />)}
          <circle cx={x + ref[0] * s} cy={y + ref[1] * s} r={6} fill="none" stroke="#7fffa0" strokeWidth={2.5} />
          <Txt x={x} y={y + 60} t={`${p}${extra.garra ? ` garra ${extra.garra}` : ""}${extra.queimada ? " queimada 1" : ""}`} cor="#fdf3cf" />
        </g>
      );
    })}
    {at(540 + 160, 1600, <Sombra a={A} pose="golpe" s={0.62} brilho={1} garra={1} id="spB" />)}
    <Txt x={700} y={1660} t="golpe + brilho 1 (luz da cúpula)" cor="#fdf3cf" />
    {at(990, 1600, <Sombra a={A} pose="pe" s={0.4} vira={-1} opacidade={0.6} olhos={0.4} sorriso={0.3} id="spV" />)}
    <Txt x={960} y={1660} t="vira −1 · op .6" cor="#fdf3cf" tam={22} />
    <Claro y={1840} t="1 · Sombra s .62 — círculo verde = SOMBRA_REF.garra[pose]" />
  </g>
);

// ------------------------------------------------------------------ 2 · PortaClose
const Portas: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#efe3c8" />
    <Txt x={540} y={52} t="PortaClose — abre 0 (mão, maçaneta .6) · .5 · 1" tam={34} />
    <Painel x={18} y={80} w={340}><PortaClose a={A} abre={0} macaneta={0.6} mao={1} id="pc0" /></Painel>
    <Painel x={370} y={80} w={340}><PortaClose a={A} abre={0.5} macaneta={1} mao={1} fumacaFresta={0.6} olhosFora={0.8} id="pc1" /></Painel>
    <Painel x={722} y={80} w={340}><PortaClose a={A} abre={1} fumacaFresta={1} olhosFora={1} id="pc2" /></Painel>
    <Txt x={540} y={730} t="embaixo: abre .3 · mão 1 · maçaneta 1 · fumaça .5 · olhos .7 (o gancho H2)" tam={26} />
    <Painel x={230} y={750} w={620}><PortaClose a={A} abre={0.3} macaneta={1} mao={1} fumacaFresta={0.5} olhosFora={0.7} id="pc3" /></Painel>
  </g>
);

// ------------------------------------------------------------------ 3 · cúpula: impacto e buraco de porta
const Cupulas: React.FC = () => {
  const B = CASA9.buraco;
  return (
    <g>
      <rect width={1080} height={1920} fill="#efe3c8" />
      <Txt x={540} y={52} t="Cúpula — impacto k .2 (quadro 0)  ·  buraco de porta k 1 + pé de fumaça" tam={30} />
      <Painel x={20} y={80} w={510}><CenaQuadro0 a={A} golpe={0.2} id="cq" /></Painel>
      <Painel x={550} y={80} w={510}>
        <ExteriorCasa9 a={A} buraco={1} id="cb"
          naFrente={
            <g>
              {at(B.x0 - 330, CASA9.frente - 30, <SombraRasteja a={A} k={1} comprimento={360} id="cbr" />)}
              {at(CASA9.sombra.x - 20, CASA9.sombra.y, <Sombra a={A} pose="estende" s={1.05} brilho={0.7} id="cbs" />)}
            </g>
          } />
      </Painel>
      <Txt x={540} y={1040} t="impacto k = .05 · .2 · .4 · .7 (CupulaLuz sozinha, parte tudo)" tam={28} />
      {[0.05, 0.2, 0.4, 0.7].map((k, i) => (
        <g key={i}>
          <svg x={20 + i * 262} y={1070} width={250} height={420} viewBox="0 0 500 840">
            <rect width={500} height={840} fill="#26304f" />
            <CupulaLuz a={A} cx={420} cy={760} rx={330} ry={600} impacto={{ x: 130, y: 420, k }} id={`ci${i}`} />
          </svg>
          <Txt x={145 + i * 262} y={1520} t={`k ${k}`} />
        </g>
      ))}
      <svg x={20} y={1560} width={1040} height={330} viewBox="0 0 1040 330">
        <rect width={1040} height={330} fill="#26304f" />
        <CupulaLuz a={A} cx={520} cy={320} rx={480} ry={300} buracoPorta={{ x0: 460, x1: 580, y0: 160, y1: 320, k: 0.6 }} forca={0.8} id="cbk" />
        <FumacaRoxa a={A} x={150} y={300} k={1} s={1} id="cfr" />
        <Txt x={150} y={40} t="FumacaRoxa" cor="#fdf3cf" />
        <Txt x={820} y={40} t="buraco k .6 · forca .8" cor="#fdf3cf" />
      </svg>
    </g>
  );
};

// ------------------------------------------------------------------ 4 · olhos no escuro + rastejando
const Olhos: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#141024" />
    <Claro y={60} t="OlhosNoEscuro — 7 pares, acesos 7 (com cabeças)" />
    {at(540, 440, <OlhosNoEscuro a={A} pares={7} acesos={7} id="o1" />)}
    <Claro y={760} t="acesos 4,5 (o 5º no meio do pop) · sem cabeças · espalha .8" />
    {at(540, 1000, <OlhosNoEscuro a={A} pares={7} acesos={4.5} cabecas={false} espalha={0.8} id="o2" />)}
    <rect y={1300} width={1080} height={620} fill="#3a2f2a" />
    <path d="M0 1500 L1080 1500" stroke="#6b5040" strokeWidth={4} />
    <Claro y={1340} t="SombraRasteja k .25 · .6 · 1 (comprimento 520)" />
    {at(40, 1500, <SombraRasteja a={A} k={0.25} id="r1" />)}
    {at(40, 1650, <SombraRasteja a={A} k={0.6} id="r2" />)}
    {at(40, 1820, <SombraRasteja a={A} k={1} id="r3" />)}
  </g>
);

// ------------------------------------------------------------------ 5 · rastreador + letreiro + carimbo
const Hud: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#2a3152" />
    {[
      { ab: [0, 0, 0, 0], d: 0, t: "fechadas" },
      { ab: [1, 0.5, 0, 0], d: 0, t: "1 aberta · 2 abrindo (.5)" },
      { ab: [1, 1, 1, 1], d: 0, t: "todas abertas" },
      { ab: [1, 1, 1, 1], d: 0.5, t: "douradas .5" },
      { ab: [1, 1, 1, 1], d: 1, t: "douradas 1 (fim)" },
    ].map((r, i) => (
      <g key={i}>
        <g transform={`translate(${i % 2 ? 480 : 0} ${Math.floor(i / 2) * 150 - 180})`}>
          <RastreadorPortas a={A + i} abertas={r.ab} douradas={r.d} id={`ra${i}`} />
        </g>
        <Txt x={(i % 2 ? 480 : 0) + 228} y={Math.floor(i / 2) * 150 - 180 + 400} t={r.t} cor="#fdf3cf" tam={22} />
      </g>
    ))}
    <Letreiro9 a={5} de={0} linhas={["A NÃO SER QUE", "VOCÊ ABRA"]} destaque="ABRA" y={700} id="l1" />
    <Letreiro9 a={5} de={0} linhas={["VOCÊ ABRE 4"]} destaque="4" y={920} id="l2" />
    <Letreiro9 a={5} de={0} linhas={["CHEIA DE DEUS"]} destaque="DEUS" cor="#c98a1a" y={1100} id="l3" />
    <Letreiro9 a={0.12} de={0} linhas={["A MAIS", "PERIGOSA"]} destaque="PERIGOSA" y={1300} id="l4" />
    <Txt x={540} y={1440} t="↑ Letreiro9 no meio do pop (de + .12)" cor="#fdf3cf" tam={22} />
    <CarimboRef a={5} de={0} txt="EF 4:27" x={250} y={1560} id="c1" />
    <CarimboRef a={5} de={0} txt="2 CO 2:11" x={720} y={1560} rot={6} id="c2" />
    <CarimboRef a={5} de={0} txt="MT 12:45" x={250} y={1760} id="c3" />
    <CarimboRef a={0.06} de={0} txt="AT 5:3" x={720} y={1760} id="c4" />
    <Txt x={720} y={1880} t="↑ caindo (de + .06)" cor="#fdf3cf" tam={22} />
  </g>
);

const PAGINAS = [Quadro0, Poses, Portas, Cupulas, Olhos, Hud];

const Folha: React.FC = () => {
  const f = useCurrentFrame();
  const Pg = PAGINAS[Math.min(PAGINAS.length - 1, f)];
  return (
    <AbsoluteFill style={{ background: COR.papel }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <TintaDefs ferver={false} /><Defs2 />
        <Pg />
        {f === 0 && (
          <g opacity={0.5}>
            <path d="M0 230 L1080 230 M0 1440 L1080 1440 M850 0 L850 1920" stroke="#e0453a" strokeWidth={3} strokeDasharray="14 10" />
            <rect x={0} y={1320} width={1080} height={120} fill="#e0453a" opacity={0.12} />
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

registerRoot(() => <Composition id="FolhaPortas" component={Folha} durationInFrames={PAGINAS.length} fps={30} width={1080} height={1920} />);
