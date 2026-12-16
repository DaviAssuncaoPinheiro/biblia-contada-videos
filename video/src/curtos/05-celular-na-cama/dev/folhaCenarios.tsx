// Folha de verificação dos cenários e móveis do curto 05. Composição: FolhaCenarios (1080×1920, um quadro por folha).
// uso (na pasta video/): ENTRY=src/curtos/05-celular-na-cama/dev/folhaCenarios.tsx node tools/stills.mjs FolhaCenarios <prefixo> 0,1,2,3,4,5,6,7,8,9,10 0.4
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { TintaDefs, FONTE } from "../../../estilo/tintaPapel";
import { Defs2 } from "../../../estilo/v2/base";
import { Papel } from "../../../stories/01-site/comum";
import {
  QuartoFrente, QuartoDeCima, CamaDeCima, Vinha, Sala, Casamento, CeuDourado, CriadoMudo, Abajur, QuadroCasamento, Janela, Caminha, Tomada, CamaCasal,
  QF, QC, SALA, CASAMENTO, VINHA, travesseirosDeCima,
} from "../cenarios";

type Pt = [number, number];
const Marca: React.FC<{ p: Pt; txt: string; cor?: string }> = ({ p, txt, cor = "#ff3b7a" }) => (
  <g>
    <circle cx={p[0]} cy={p[1]} r={14} fill="none" stroke={cor} strokeWidth={4} />
    <path d={`M${p[0] - 24} ${p[1]} L${p[0] + 24} ${p[1]} M${p[0]} ${p[1] - 24} L${p[0]} ${p[1] + 24}`} stroke={cor} strokeWidth={3} />
    <text x={p[0] + 18} y={p[1] - 18} fontFamily="sans-serif" fontSize={24} fill={cor} stroke="#fff" strokeWidth={5} paintOrder="stroke">{txt}</text>
  </g>
);
const Rot: React.FC<{ x: number; y: number; t: string; tam?: number; cor?: string }> = ({ x, y, t, tam = 54, cor = "#fff" }) => (
  <text x={x} y={y} fontFamily={FONTE.titulo} fontSize={tam} fill={cor} stroke="#2b1d17" strokeWidth={10} paintOrder="stroke" strokeLinejoin="round">{t}</text>
);
/** cabeça de mentira (círculo) para conferir o slot naCama */
const Cabeca: React.FC<{ p: Pt; c: string; r?: number }> = ({ p, c, r = 70 }) => <circle cx={p[0]} cy={p[1] - 20} r={r} fill={c} stroke="#3b2416" strokeWidth={4} opacity={0.9} />;

/** célula 1080×1920 reduzida a `s` em (x,y) */
const Cel: React.FC<{ x: number; y: number; s: number; id: string; t?: string; children: React.ReactNode }> = ({ x, y, s, id, t, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <clipPath id={`cel${id}`}><rect x={0} y={0} width={1080} height={1920} /></clipPath>
    <g clipPath={`url(#cel${id})`}>{children}</g>
    <rect x={0} y={0} width={1080} height={1920} fill="none" stroke="#2b1d17" strokeWidth={8} />
    {t && <Rot x={30} y={110} t={t} tam={80} />}
  </g>
);

const FOLHAS: ((a: number) => React.ReactNode)[] = [
  // 0 — QuartoFrente luz tela (com marcas do slot)
  (a) => (
    <g>
      <QuartoFrente a={a} luz="tela" cobertor="dois"
        naCama={<g><Cabeca p={QF.travesseiros.esq} c="#fff7ea" /><Cabeca p={QF.travesseiros.dir} c="#fbe4dc" /><Cabeca p={QF.travesseiros.meio} c="#3d4450" r={50} /></g>}
        naFrente={<g>
          {(["esq", "meio", "dir"] as const).map((t) => <Marca key={t} p={QF.travesseiros[t]} txt={t} />)}
          <path d={`M100 ${QF.linhaCobertor} L980 ${QF.linhaCobertor}`} stroke="#ff3b7a" strokeWidth={3} strokeDasharray="10 8" />
          <Marca p={QF.relogio} txt="relógio" cor="#36f" />
          <Rot x={40} y={1880} t="QuartoFrente · tela · dois" tam={50} />
        </g>} />
    </g>
  ),
  // 1 — variações de luz do QuartoFrente
  (a) => (
    <g>
      <rect width={1080} height={1920} fill="#eadfc6" />
      <Cel x={0} y={0} s={0.5} id="a" t="abajur · um"><QuartoFrente id="q1" a={a} luz="abajur" cobertor="um" /></Cel>
      <Cel x={540} y={0} s={0.5} id="b" t="escuro · puxa 60"><QuartoFrente id="q2" a={a} luz="escuro" cobertor="dois" puxa={60} /></Cel>
      <Cel x={0} y={960} s={0.5} id="c" t="amanhecer · nenhum"><QuartoFrente id="q3" a={a} luz="amanhecer" cobertor="nenhum" travesseiros={["esq", "dir"]} /></Cel>
      <Cel x={540} y={960} s={0.5} id="d" t="tela→amanhecer .5"><QuartoFrente id="q4" a={a} luz="tela" para="amanhecer" k={0.5} cobertor="dois" /></Cel>
    </g>
  ),
  // 2 — QuartoDeCima luz tela, larg 700, brilhos
  (a) => {
    const T = travesseirosDeCima(700);
    return (
      <QuartoDeCima a={a} larg={700} luz="tela" brilhos={[[T.esq[0] - 60, T.esq[1] + 40, 200], [T.dir[0] + 60, T.dir[1] + 40, 200]]}
        naCama={<g><Cabeca p={T.esq} c="#fff7ea" /><Cabeca p={T.dir} c="#fbe4dc" /><Cabeca p={T.meio} c="#3d4450" r={50} /></g>}
        naFrente={<g>
          {(["esq", "meio", "dir"] as const).map((t) => <Marca key={t} p={T[t]} txt={t} />)}
          <path d={`M-380 ${T.cobertor} L380 ${T.cobertor}`} stroke="#ff3b7a" strokeWidth={3} strokeDasharray="10 8" />
          <Rot x={-500} y={780} t="QuartoDeCima · tela · 700" tam={50} />
        </g>} />
    );
  },
  // 3 — CamaDeCima esticando: 700, 1500, 3500
  () => (
    <g>
      <rect width={1080} height={1920} fill="#d8c8a6" />
      {([[700, 0.62, 380], [1500, 0.5, 980], [3500, 0.25, 1560]] as [number, number, number][]).map(([lg, s, y]) => (
        <g key={lg}>
          <g transform={`translate(540 ${y}) scale(${s})`} filter="url(#t2)"><CamaDeCima larg={lg} id={`cc${lg}`} puxa={lg === 1500 ? 40 : 0} cobertor={lg === 3500 ? "um" : "dois"} /></g>
          <Rot x={30} y={y - 1060 * s / 2 - 10 < 40 ? 70 : y - 1060 * s / 2 - 10} t={`larg ${lg}${lg === 1500 ? " · puxa 40" : ""}${lg === 3500 ? " · um" : ""}`} tam={44} />
        </g>
      ))}
    </g>
  ),
  // 4 — QuartoDeCima: outras luzes e zoom
  (a) => (
    <g>
      <rect width={1080} height={1920} fill="#eadfc6" />
      <Cel x={0} y={0} s={0.5} id="e" t="escuro · 1100"><QuartoDeCima id="c1" a={a} larg={1100} zoom={0.8} luz="escuro" /></Cel>
      <Cel x={540} y={0} s={0.5} id="f" t="amanhecer"><QuartoDeCima id="c2" a={a} larg={900} luz="amanhecer" abajurAceso={0} /></Cel>
      <Cel x={0} y={960} s={0.5} id="g" t="dourada · um"><QuartoDeCima id="c3" a={a} larg={800} luz="dourada" cobertor="um" travesseiros={["esq", "dir"]} /></Cel>
      <Cel x={540} y={960} s={0.5} id="h" t="zoom .26 · 3500"><QuartoDeCima id="c4" a={a} larg={3500} zoom={0.26} luz="tela" brilhos={[[-1600, -320, 260], [1600, -320, 260]]} /></Cel>
    </g>
  ),
  // 5 — Vinha
  (a) => <Vinha a={a} naFrente={<g><Marca p={VINHA.centroLivre} txt="centro livre" /><path d={`M0 ${VINHA.chao} L1080 ${VINHA.chao}`} stroke="#ff3b7a" strokeWidth={3} strokeDasharray="10 8" /><Rot x={40} y={1880} t="Vinha · murcha 0" tam={50} /></g>} />,
  // 6 — Sala
  (a) => (
    <Sala a={a} luz="noite" porta={1}
      naCaminha={<rect x={SALA.caminhaDentro[0] - 60} y={SALA.caminhaDentro[1] - 70} width={120} height={150} rx={22} fill="#3d4450" stroke="#3b2416" strokeWidth={4} transform={`rotate(-70 ${SALA.caminhaDentro[0]} ${SALA.caminhaDentro[1]})`} />}
      naFrente={<g><Marca p={SALA.caminha} txt="caminha" /><Marca p={SALA.caminhaDentro} txt="dentro" cor="#36f" /><Marca p={SALA.tomada} txt="tomada" /><Rot x={40} y={1880} t="Sala · noite · porta 1" tam={50} /></g>} />
  ),
  // 7 — Casamento
  (a) => <Casamento a={a} naFrente={<g><path d={`M0 ${CASAMENTO.chao} L1080 ${CASAMENTO.chao}`} stroke="#ff3b7a" strokeWidth={3} strokeDasharray="10 8" /><Rot x={40} y={1880} t="Casamento" tam={50} /></g>} />,
  // 8 — CéuDourado
  (a) => <CeuDourado a={a} naFrente={<Rot x={40} y={1880} t="CeuDourado" tam={50} />} />,
  // 9 — mais variações
  (a) => (
    <g>
      <rect width={1080} height={1920} fill="#eadfc6" />
      <Cel x={0} y={0} s={0.5} id="i" t="murcha .8 · comidos 1,4"><Vinha id="v2" a={a} murcha={0.8} comidos={[1, 4]} /></Cel>
      <Cel x={540} y={0} s={0.5} id="j" t="Sala escuro · porta 0"><Sala id="s2" a={a} luz="escuro" porta={0} led={0.4} cobertorCaminha={1} /></Cel>
      <Cel x={0} y={960} s={0.5} id="k" t="porta .4 · noite"><Sala id="s3" a={a} luz="noite" porta={0.4} /></Cel>
      <Cel x={540} y={960} s={0.5} id="l" t="QF escuro · sol .3"><QuartoFrente id="q5" a={a} luz="escuro" janela={0.3} cobertor="um" /></Cel>
    </g>
  ),
  // 10 — móveis
  (a) => (
    <g>
      <rect width={1080} height={1920} fill="#f3e6c8" />
      <g filter="url(#t2)">
        <g transform="translate(160 560)"><CriadoMudo /></g>
        <g transform="translate(160 310)"><Abajur aceso={0} /></g>
        <g transform="translate(420 560)"><CriadoMudo w={180} h={220} corM="#a87048" /></g>
        <g transform="translate(420 340)"><Abajur aceso={1} corBase="#c98a7c" id="ab2" /></g>
        <g transform="translate(800 330)"><QuadroCasamento id="qx" /></g>
        <Janela x={80} y={760} w={300} h={360} ceu="lua" a={a} id="j1" />
        <Janela x={640} y={760} w={300} h={360} ceu="sol" a={a} id="j2" corCortina="#9db48a" />
        <g transform="translate(270 1580)"><Caminha cobertor={0.2} id="m1" /></g>
        <g transform="translate(700 1600)"><Caminha cobertor={1} w={240} id="m2" dentro={<rect x={-50} y={-150} width={100} height={60} rx={14} fill="#3d4450" />} /></g>
        <g transform="translate(960 1420)"><Tomada fioAte={[-60, 150]} /></g>
        <g transform="translate(540 1800) scale(0.3)"><CamaCasal id="cx" cobertor="um" /></g>
      </g>
      <Rot x={40} y={1890} t="móveis" tam={50} />
    </g>
  ),
];

const Folha: React.FC = () => {
  const f = useCurrentFrame();
  const a = f * 0.37;
  return (
    <AbsoluteFill style={{ background: "#eadfc6", overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs /><Defs2 /></svg>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        {FOLHAS[Math.min(f, FOLHAS.length - 1)](a)}
      </svg>
      <Papel />
    </AbsoluteFill>
  );
};
registerRoot(() => <Composition id="FolhaCenarios" component={Folha} durationInFrames={FOLHAS.length} fps={30} width={1080} height={1920} />);
void QC;
