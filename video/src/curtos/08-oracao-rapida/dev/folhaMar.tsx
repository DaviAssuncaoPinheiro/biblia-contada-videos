// Folha de verificação do ELENCO DO MAR do curto 08 (elenco_mar.tsx). Composição: FolhaMar (mudo, 1080×1920, 1 quadro por página).
//   0 = QUADRO 0 do gancho (tempestade + raio, Pedro em close, placa com 3 "?")   1 = água no queixo + mão de Jesus entrando
//   2 = MaosClose toque 0 · .6 · 1                                                3 = Jesus sobre a água puxando Pedro, barco ao fundo
//   4 = Pedro de corpo inteiro afundando 0 · .5 · 1 (olhando a onda)              5 = placas cheias + Cronometro "1 s" e girando
//   6 = mar calmo (calma 1)                                                       7 = variante B: MaosClose quase tocando + placa
// uso (na pasta video/): ENTRY=src/curtos/08-oracao-rapida/dev/folhaMar.tsx node tools/stills.mjs FolhaMar <prefixo> 0,1,2,3,4,5,6,7 0.5
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { COR, TintaDefs } from "../../../estilo/tintaPapel";
import { Defs2 } from "../../../estilo/v2/base";
import {
  BarcoDiscipulos, BracoJesus, Cronometro, JesusNaAgua, MAR_QUADRO0, MaosClose, MarTempestade, OndaSom, PEDRO_AGUA, PedroAndandoAgua, PedroNaAgua,
  PlacaTresPalavras, maoJesusAgua,
} from "../elenco_mar";

const L = "#3b2416";
const A = 1.3; // tempo fixo das folhas
const Txt: React.FC<{ x: number; y: number; t: string; tam?: number; cor?: string }> = ({ x, y, t, tam = 28, cor = L }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={tam} fill={cor} fontFamily="sans-serif" fontWeight={600}>{t}</text>
);
const at = (x: number, y: number, el: React.ReactNode, s = 1) => <g transform={`translate(${x} ${y}) scale(${s})`}>{el}</g>;
const cam = (z: number, cx: number, cy: number, el: React.ReactNode) => <g transform={`translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})`}>{el}</g>;
const Q = MAR_QUADRO0;
const TIT: [string, string] = ["A ORAÇÃO MAIS RÁPIDA", "DA BÍBLIA"];
const Branco: React.FC<{ y: number; t: string }> = ({ y, t }) => <Txt x={540} y={y} t={t} cor="#fdf3cf" />;

// ------------------------------------------------------------------ 0 · quadro 0 do gancho
const Quadro0: React.FC<{ a?: number }> = ({ a = 0 }) => (
  <g>
    {cam(Q.cam.z0, Q.cam.x, Q.cam.y, (
      <g>
        <MarTempestade a={a} raio={0.85} parte="fundo" horizonte={Q.horizonte} raioX={Q.raioX} raioY={Q.raioY} />
        {at(Q.pedro.x, Q.pedro.y, <PedroNaAgua a={a} agua={Q.pedro.agua} braco={Q.pedro.braco} expr="pavor" olhar={[-1, -2]} />, Q.pedro.s)}
        <MarTempestade a={a} parte="frente" frente={Q.frente} />
      </g>
    ))}
    {at(Q.placa[0], Q.placa[1], <PlacaTresPalavras a={a} titulo={TIT} slots={[null, null, null]} />)}
  </g>
);

// ------------------------------------------------------------------ 1 · água no queixo + mão de Jesus
const Queixo: React.FC = () => (
  <g>
    {cam(1.12, 540, 1100, (
      <g>
        <MarTempestade a={A} parte="fundo" horizonte={Q.horizonte} />
        {at(560, 2040, <PedroNaAgua a={A} agua={1} braco={1} expr="pavor" olhar={[-4, -4]} id="q1" />, 3.2)}
        {at(230, 560, <BracoJesus a={A} comp={320} />, 3.4)}
        <MarTempestade a={A} parte="frente" frente={1700} />
      </g>
    ))}
    <Branco y={1820} t="1 · PedroNaAgua agua 1 (queixo) · BracoJesus (s 3,4) entrando do alto à esquerda" />
  </g>
);

// ------------------------------------------------------------------ 2 · MaosClose 0 / .6 / 1
const Painel: React.FC<{ x: number; y: number; w: number; children: React.ReactNode }> = ({ x, y, w, children }) => (
  <g>
    <svg x={x} y={y} width={w} height={(w * 1920) / 1080} viewBox="0 0 1080 1920">{children}</svg>
    <rect x={x} y={y} width={w} height={(w * 1920) / 1080} fill="none" stroke={L} strokeWidth={4} />
  </g>
);
const Maos: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#efe3c8" />
    <Txt x={540} y={52} t="MaosClose — toque 0 · .6 · 1 (embaixo: toque 1, estouro .3)" tam={34} />
    {[0, 0.6, 1].map((t, i) => (
      <g key={i}>
        <Painel x={18 + i * 352} y={80} w={340}><MaosClose a={A} toque={t} id={`mc${i}`} raio={i === 0 ? 0.6 : 0} /></Painel>
        <Txt x={18 + i * 352 + 170} y={700} t={`toque ${t}`} />
      </g>
    ))}
    <Painel x={250} y={730} w={580}><MaosClose a={A} toque={1} id="mcG" /></Painel>
  </g>
);

// ------------------------------------------------------------------ 3 · Jesus puxando Pedro, barco ao fundo
const Puxa: React.FC = () => {
  const sup = 1360, sJ = 1.9;
  const jx = 360;
  const mj = maoJesusAgua(1, 0.6);
  const mjT: [number, number] = [jx + mj[0] * sJ, sup + mj[1] * sJ];
  const px = 800, py = sup + 150 * sJ + 30;
  // alvo da mão do Pedro (espelhado) em coordenadas locais
  const alvo: [number, number] = [-(mjT[0] - px) / sJ - 6, (mjT[1] - py) / sJ + 4];
  return (
    <g>
      <MarTempestade a={A} calma={0.15} parte="fundo" horizonte={820} />
      {at(830, 940, <BarcoDiscipulos a={A} />, 0.62)}
      {at(px, py, <g transform="scale(-1 1)"><PedroNaAgua a={A} agua={0} alvo={alvo} expr="alivio" lw={4} id="pp" balanca={0.3} /></g>, sJ)}
      {at(jx, sup, <JesusNaAgua a={A} estende={1} puxa={0.6} expr="sorri" />, sJ)}
      <MarTempestade a={A} calma={0.15} parte="frente" frente={1800} />
      <Branco y={1840} t="3 · JesusNaAgua estende 1 puxa .6 · PedroNaAgua agua 0 alivio (espelhado) · BarcoDiscipulos s .62" />
    </g>
  );
};

// ------------------------------------------------------------------ 4 · Pedro afundando
const Afunda: React.FC = () => (
  <g>
    <MarTempestade a={A} parte="fundo" horizonte={760} />
    {[0, 0.5, 1].map((af, i) => (
      <g key={i}>
        {at(190 + i * 350, 1260, <PedroAndandoAgua a={A + i * 0.4} afunda={af} olhaOnda={i === 0 ? 0 : 1} id={`pa${i}`} />, 1.25)}
        <Txt x={190 + i * 350} y={1400} t={`afunda ${af} · olha ${i === 0 ? 0 : 1}`} cor="#fdf3cf" />
      </g>
    ))}
    <MarTempestade a={A} parte="frente" frente={1720} />
    <Branco y={1840} t="4 · PedroAndandoAgua (s 1,25): pés → joelhos → cintura" />
  </g>
);

// ------------------------------------------------------------------ 5 · placas + cronômetro
const Placas: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#2a3152" />
    {at(540, 260, <PlacaTresPalavras a={20} titulo={TIT} slots={["SENHOR", "SALVA", "ME"]} entra={[15.56, 16.34, 16.7]} />)}
    {at(540, 640, <PlacaTresPalavras a={63.2} titulo={["A ORAÇÃO MAIS FORTE", "DE HOJE"]} slots={["DEUS", "ME", "AJUDA"]} entra={[62.31, 62.95, 63.03]} id="pl2" />)}
    {at(540, 1020, <PlacaTresPalavras a={16.45} titulo={TIT} slots={["SENHOR", "SALVA", null]} entra={[15.56, 16.34, 99]} id="pl3" />)}
    <Txt x={540} y={1200} t="↑ no meio do pop de SALVA (a = entra + .11)" cor="#fdf3cf" />
    {at(250, 1500, <Cronometro a={A} gira={0} texto="1 s" />, 1.2)}
    {at(680, 1500, <Cronometro a={A} gira={1} texto="10 min" />, 1.2)}
    <Txt x={250} y={1800} t="Cronometro gira 0 · 1 s" cor="#fdf3cf" />
    <Txt x={680} y={1800} t="gira 1 · 10 min" cor="#fdf3cf" />
  </g>
);

// ------------------------------------------------------------------ 6 · mar calmo
const Calmo: React.FC = () => (
  <g>
    <MarTempestade a={A} calma={1} parte="fundo" horizonte={820} />
    {at(820, 930, <BarcoDiscipulos a={A} balanco={0.15} />, 0.62)}
    {at(380, 1380, <JesusNaAgua a={A} estende={0.3} expr="sorri" brilho={0.7} vento={0.2} id="jc" />, 1.9)}
    {at(700, 1380 + 150 * 1.9 + 30, <PedroNaAgua a={A} agua={0} braco={0} expr="sorri" lw={4} id="pc" balanca={0.4} />, 1.9)}
    <MarTempestade a={A} calma={1} parte="frente" frente={1800} />
    <Txt x={540} y={1840} t="6 · calma 1 (amanhecendo) · barco balanço .15 · Pedro sorri" />
  </g>
);

// ------------------------------------------------------------------ 7 · variante B (quadro 0)
const VarB: React.FC = () => (
  <g>
    {cam(1.04, 540, 1000, <MaosClose a={0} toque={0.55} variante="B" raio={0.85} id="mb" />)}
    {at(Q.placa[0], Q.placa[1], <PlacaTresPalavras a={0} titulo={TIT} slots={[null, null, null]} id="plb" />)}
  </g>
);

// ------------------------------------------------------------------ extra · grito com onda de som (sobre o quadro 0)
export const Grito: React.FC<{ a: number }> = ({ a }) => {
  const b = PEDRO_AGUA.boca;
  return at(Q.pedro.x + b[0] * Q.pedro.s, Q.pedro.y + b[1] * Q.pedro.s, <OndaSom a={a} dir={-70} />);
};

const PAGINAS = [() => <Quadro0 />, Queixo, Maos, Puxa, Afunda, Placas, Calmo, VarB];

const Folha: React.FC = () => {
  const f = useCurrentFrame();
  const P = PAGINAS[Math.min(PAGINAS.length - 1, f)];
  const cena = [0, 1, 3, 6, 7].includes(f);
  return (
    <AbsoluteFill style={{ background: COR.papel }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <TintaDefs ferver={false} /><Defs2 />
        <rect width={1080} height={1920} fill="#1b2140" />
        <P />
        {cena && <g opacity={0.5}><path d="M0 260 L1080 260" stroke="#e0453a" strokeWidth={3} strokeDasharray="14 10" /><rect x={0} y={1480} width={1080} height={80} fill="#e0453a" opacity={0.12} /></g>}
      </svg>
    </AbsoluteFill>
  );
};

registerRoot(() => <Composition id="FolhaMar" component={Folha} durationInFrames={PAGINAS.length} fps={30} width={1080} height={1920} />);
