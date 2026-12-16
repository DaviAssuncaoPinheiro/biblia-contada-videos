// CENÁRIO · PALCO DO GLÓBI (estúdio de explicação) — ep. 02, cenas 2, 4 e 7. Palco fofo: cortinas de veludo vinho com
// bambinela franjada, piso de tábuas com borda e ribalta, fundo carne-rosado com padrão de células, holofotes circulares no
// chão com fachos suaves. modo "raiox": o MESMO espaço escuro azul-petróleo com grade luminosa e varredura (pras silhuetas
// de raio-X dele e dela).
//
// MUNDO: 1920x1080 padrão; desenhado em x −240…2160, y −160…1240.
// CAMADAS: <Palco a modo holofote/> → personagens/objetos → <PalcoFrente a modo/> (opcional: ribalta acesa na beira).
// PROPS: Palco { a, modo? "normal" | "raiox", raiox? 0…1 (mistura p/ transição; sobrepõe `modo`), holofote? [x, y] (centro do
//                círculo de luz principal no chão), luz? 0…1 (intensidade dos holofotes) }
//        PalcoFrente { a, modo?, raiox? }  (só a ribalta)
import React from "react";
import { C, FONTE, Massa, Pt, useUid } from "../base";
import { mistura } from "../fx";
import { curvaPor } from "./comum";
import { AREA, Halo, PisoTabuas, f1 } from "./ep02kit";

const { x0: X0, x1: X1, y0: Y0, y1: Y1 } = AREA;

export const PALCO = {
  area: AREA,
  /** linha do fundo do piso (parede/palco) e beira da frente (ribalta) */
  fundoPiso: 760,
  beira: 1060,
  /** chão dos personagens principais (pés) */
  chao: 900,
  /** posições (pés): dois personagens/objetos lado a lado ou um no centro. Escala sugerida 1,1 (ELE 440 / ELA 396) */
  esquerda: { x: 640, y: 900, s: 1.1 },
  centro: { x: 960, y: 905, s: 1.1 },
  direita: { x: 1280, y: 900, s: 1.1 },
  /** objetos grandes (tanques, balanças): um pouco mais afastados */
  objEsquerda: { x: 600, y: 910 },
  objDireita: { x: 1320, y: 910 },
  /** Glóbi narrador na frente, canto direito */
  globi: { x: 1620, y: 1010, s: 0.9 },
  /** holofotes secundários fixos (no chão) */
  spots: [[520, 880], [1400, 880]] as Pt[],
  /** abertura entre as cortinas */
  boca: { x0: 250, x1: 1670 },
};

const VINHO = "#8a1f3a", VINHO_S = "#5e1026", VINHO_B = "#c24a66", OURO = "#ffc93c", OURO_S = "#d4921a";
const PET = "#0d3340", PET2 = "#0a2833", CIANO = "#5ae8ff";

/* ================================================================== PALCO */
export const Palco: React.FC<{ a: number; modo?: "normal" | "raiox"; raiox?: number; holofote?: Pt; luz?: number }> = ({ a, modo = "normal", raiox, holofote = [960, 900], luz = 1 }) => {
  const k = raiox ?? (modo === "raiox" ? 1 : 0);
  return (
    <g>
      {k < 1 && <PalcoNormal a={a} holofote={holofote} luz={luz} />}
      {k > 0 && <g opacity={k}><PalcoRaiox a={a} holofote={holofote} luz={luz} /></g>}
    </g>
  );
};

/** cortina lateral franzida (lado −1 esquerda / 1 direita). `cores` normal ou silhueta */
const Cortina: React.FC<{ a: number; lado: number; raiox?: boolean }> = ({ a, lado, raiox }) => {
  const xb = lado < 0 ? PALCO.boca.x0 : PALCO.boca.x1, xe = lado < 0 ? X0 : X1;
  const sw = 6 * Math.sin(a * 0.7 + lado);
  // borda interna faz curva (cortina presa na altura do prendedor)
  const pts: Pt[] = [[xb + lado * 40, Y0], [xb + lado * 10, 200], [xb - lado * 30 + sw, 470], [xb + lado * 30, 640], [xb + lado * 6, Y1]];
  const d = `M${xe} ${Y0} L${pts[0][0]} ${pts[0][1]} ` + curvaPor(pts, false).replace(/^M[^C]*/, "") + ` L${xe} ${Y1} Z`;
  const cor = raiox ? "#081c24" : VINHO, som = raiox ? "#04121a" : VINHO_S;
  return (
    <g>
      <Massa d={d} cor={cor} sombra={som} luz={18} brilho={null} linha={raiox ? CIANO : C.linha} sw={raiox ? 4 : 5}>
        {Array.from({ length: 6 }, (_, i) => {
          const fx = xb + lado * (60 + i * 75), ondula = 10 * Math.sin(a * 0.7 + i);
          return <path key={i} d={`M${fx} ${Y0} Q${fx - lado * 30 + ondula} 470 ${fx + lado * 10} 640 L${fx + lado * 14} ${Y1}`} stroke={raiox ? "#0f2a36" : i % 2 ? VINHO_S : VINHO_B} strokeWidth={i % 2 ? 16 : 10} fill="none" opacity={raiox ? 1 : i % 2 ? 0.8 : 0.55} />;
        })}
      </Massa>
      {/* prendedor dourado com borla */}
      <g transform={`translate(${xb - lado * 20 + sw} 480)`}>
        <path d={`M${-lado * 10} -16 Q${lado * 60} -30 ${lado * 140} -10`} stroke={raiox ? CIANO : C.linha} strokeWidth={raiox ? 4 : 18} fill="none" strokeLinecap="round" opacity={raiox ? 0.6 : 1} />
        {!raiox && <path d={`M${-lado * 10} -16 Q${lado * 60} -30 ${lado * 140} -10`} stroke={OURO} strokeWidth={10} fill="none" strokeLinecap="round" />}
        {!raiox && (
          <g transform={`rotate(${4 * Math.sin(a * 1.4)})`}>
            <circle cx={0} cy={0} r={18} fill={OURO} stroke={C.linha} strokeWidth={4} />
            <Massa d="M-16 12 L16 12 L24 70 Q0 80 -24 70 Z" cor={OURO} sombra={OURO_S} luz={6} brilho={null} sw={4}>
              {[-14, -6, 2, 10, 18].map((x) => <path key={x} d={`M${x} 26 L${x + 2} 74`} stroke={OURO_S} strokeWidth={3} />)}
            </Massa>
          </g>
        )}
      </g>
    </g>
  );
};

/** bambinela (faixa de cima) com bordas recortadas e franja */
const Bambinela: React.FC<{ a: number; raiox?: boolean }> = ({ a, raiox }) => {
  const n = 8, w = (X1 - X0) / n;
  const dd = `M${X0} ${Y0} L${X1} ${Y0} L${X1} 110 ` + Array.from({ length: n }, (_, i) => { const j = n - 1 - i; return `Q${X0 + j * w + w / 2} ${170 + 4 * Math.sin(a + j)} ${X0 + j * w} 110`; }).join(" ") + " Z";
  return (
    <g>
      <Massa d={dd} cor={raiox ? "#081c24" : VINHO} sombra={raiox ? "#04121a" : VINHO_S} luz={14} brilho={null} linha={raiox ? CIANO : C.linha} sw={raiox ? 4 : 5}>
        {!raiox && <path d={`M${X0} 30 L${X1} 30`} stroke={OURO} strokeWidth={10} />}
        {!raiox && <path d={`M${X0} 46 L${X1} 46`} stroke={OURO_S} strokeWidth={4} strokeDasharray="12 10" />}
      </Massa>
      {!raiox && Array.from({ length: n }, (_, i) => {
        const cx = X0 + i * w + w / 2;
        return (
          <g key={i}>
            {Array.from({ length: 11 }, (_, k) => { const t = k / 10, x = X0 + i * w + t * w, y = 110 + (60 + 4 * Math.sin(a + i)) * (1 - Math.pow(2 * t - 1, 2)); return <path key={k} d={`M${f1(x)} ${f1(y - 4)} l0 18`} stroke={OURO_S} strokeWidth={5} strokeLinecap="round" />; })}
            <g transform={`translate(${cx} ${176 + 4 * Math.sin(a + i)}) rotate(${3 * Math.sin(a * 1.6 + i)})`}>
              <path d="M0 0 L0 16" stroke={C.linha} strokeWidth={4} />
              <circle cx={0} cy={20} r={9} fill={OURO} stroke={C.linha} strokeWidth={3.5} />
              <path d="M-9 26 L9 26 L13 56 L-13 56 Z" fill={OURO} stroke={C.linha} strokeWidth={3.5} strokeLinejoin="round" />
            </g>
          </g>
        );
      })}
    </g>
  );
};

/** facho de luz de um holofote do teto até um círculo no chão */
const Facho: React.FC<{ de: Pt; ate: Pt; r: number; cor: string; op: number }> = ({ de, ate, r, cor, op }) => (
  <g>
    <path d={`M${de[0] - 30} ${de[1]} L${ate[0] - r} ${ate[1]} L${ate[0] + r} ${ate[1]} L${de[0] + 30} ${de[1]} Z`} fill={cor} opacity={op * 0.16} />
    <path d={`M${de[0] - 14} ${de[1]} L${ate[0] - r * 0.5} ${ate[1]} L${ate[0] + r * 0.5} ${ate[1]} L${de[0] + 14} ${de[1]} Z`} fill={cor} opacity={op * 0.12} />
  </g>
);

const PalcoNormal: React.FC<{ a: number; holofote: Pt; luz: number }> = ({ a, holofote, luz }) => {
  const id = useUid("pc");
  const [hx, hy] = holofote;
  return (
    <g>
      <defs>
        <pattern id={id} width={150} height={150} patternUnits="userSpaceOnUse">
          <rect width={150} height={150} fill="#f6a9b4" />
          <circle cx={40} cy={40} r={30} fill="#f39aa8" stroke="#ec8c9c" strokeWidth={3} />
          <circle cx={46} cy={44} r={9} fill="#ec8c9c" />
          <circle cx={115} cy={110} r={24} fill="#f39aa8" stroke="#ec8c9c" strokeWidth={3} />
          <circle cx={110} cy={104} r={7} fill="#ec8c9c" />
          <circle cx={112} cy={30} r={6} fill="#fbc3cb" /><circle cx={30} cy={118} r={8} fill="#fbc3cb" />
        </pattern>
      </defs>
      {/* fundo com células */}
      <rect x={X0} y={Y0} width={X1 - X0} height={PALCO.fundoPiso - Y0} fill={`url(#${id})`} />
      {/* arco de fundo (ciclorama) */}
      <Massa d={`M330 ${PALCO.fundoPiso} L330 340 Q330 200 470 200 L1450 200 Q1590 200 1590 340 L1590 ${PALCO.fundoPiso} Z`} cor="#ffc2c9" sombra="#f3a2ae" luz={14} brilho={null}>
        {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={420 + i * 135} cy={270 + (i % 2) * 40} r={10 + (i % 3) * 6} fill="#ffd8dd" />)}
      </Massa>
      {/* estrelinhas de lâmpada no arco */}
      {Array.from({ length: 16 }, (_, i) => {
        const t = i / 15, x = 360 + t * 1200, y = 214 + 26 * Math.pow(2 * t - 1, 2) - 26;
        const on = (Math.floor(a * 4) + i) % 3 !== 0;
        return <circle key={i} cx={f1(x)} cy={f1(y + 26)} r={9} fill={on ? "#fff6c8" : "#e8b0a0"} stroke={C.linha} strokeWidth={2.5} />;
      })}
      {/* piso */}
      <rect x={X0} y={PALCO.fundoPiso} width={X1 - X0} height={Y1 - PALCO.fundoPiso} fill="#c98a52" />
      <PisoTabuas y0={PALCO.fundoPiso} y1={PALCO.beira} vp={[960, 200]} cor="#d99a5e" cor2="#cc8d52" linha="#8a5228" n={22} fileiras={[0, 30, 72, 130, 200, 300]} />
      <path d={`M${X0} ${PALCO.fundoPiso} L${X1} ${PALCO.fundoPiso}`} stroke={C.linha} strokeWidth={5} />
      {/* frente do palco */}
      <Massa d={`M${X0} ${PALCO.beira} L${X1} ${PALCO.beira} L${X1} ${Y1} L${X0} ${Y1} Z`} cor={VINHO} sombra={VINHO_S} luz={10} brilho={null}>
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${X0 + 100 + i * 200} ${PALCO.beira + 30} l0 140`} stroke={VINHO_S} strokeWidth={14} strokeLinecap="round" />)}
      </Massa>
      <Massa d={`M${X0} ${PALCO.beira - 14} L${X1} ${PALCO.beira - 14} L${X1} ${PALCO.beira + 12} L${X0} ${PALCO.beira + 12} Z`} cor={OURO} sombra={OURO_S} luz={5} brilho={null} />
      {/* círculos de luz no chão + fachos */}
      {PALCO.spots.map(([sx, sy], i) => (
        <g key={i}>
          <Facho de={[sx < 960 ? 300 : 1620, 120]} ate={[sx, sy]} r={150} cor="#fff3c8" op={0.7 * luz} />
          <ellipse cx={sx} cy={sy} rx={170} ry={40} fill="#fff3c8" opacity={0.28 * luz} />
        </g>
      ))}
      <Facho de={[960, 120]} ate={[hx, hy]} r={240} cor="#fff6d8" op={luz} />
      <ellipse cx={hx} cy={hy} rx={280} ry={62} fill="#fff6d8" opacity={0.42 * luz} />
      <ellipse cx={hx} cy={hy} rx={200} ry={42} fill="#fffbea" opacity={0.35 * luz} />
      <Cortina a={a} lado={-1} />
      <Cortina a={a} lado={1} />
      <Bambinela a={a} />
      {/* refletores no alto da bambinela */}
      {[300, 960, 1620].map((x, i) => (
        <g key={i} transform={`translate(${x} 120)`}>
          <Halo x={0} y={16} r={50} cor="#fff3c8" op={0.6 * luz} />
          <Massa d="M-34 -30 L34 -30 L26 14 L-26 14 Z" cor="#3a3640" sombra="#24212a" luz={5} brilho={null} sw={4} />
          <ellipse cx={0} cy={14} rx={26} ry={9} fill="#fffbe6" stroke={C.linha} strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};

const PalcoRaiox: React.FC<{ a: number; holofote: Pt; luz: number }> = ({ a, holofote, luz }) => {
  const [hx, hy] = holofote;
  const vp: Pt = [960, 200];
  const xAt = (xb: number, y: number) => vp[0] + (xb - vp[0]) * ((y - vp[1]) / (Y1 - vp[1]));
  const scan = PALCO.fundoPiso - 60 - (((a * 0.35) % 1) * (PALCO.fundoPiso - 140));
  return (
    <g>
      <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} fill={PET} />
      {/* grade da parede */}
      <g stroke={CIANO} strokeWidth={2} opacity={0.22}>
        {Array.from({ length: 26 }, (_, i) => <path key={"v" + i} d={`M${X0 + i * 100} ${Y0} L${X0 + i * 100} ${PALCO.fundoPiso}`} />)}
        {Array.from({ length: 10 }, (_, i) => <path key={"h" + i} d={`M${X0} ${Y0 + i * 100} L${X1} ${Y0 + i * 100}`} />)}
      </g>
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={X0 + (i % 26) * 100} cy={Y0 + Math.floor(i / 2) * 50 % 900} r={3} fill={CIANO} opacity={0.25 + 0.3 * Math.abs(Math.sin(a * 2 + i))} />)}
      {/* piso escuro com grade em perspectiva */}
      <rect x={X0} y={PALCO.fundoPiso} width={X1 - X0} height={Y1 - PALCO.fundoPiso} fill={PET2} />
      <g stroke={CIANO} strokeWidth={2.5} opacity={0.3}>
        {Array.from({ length: 23 }, (_, i) => { const xb = X0 - 900 + i * 190; return <path key={"p" + i} d={`M${f1(xAt(xb, PALCO.fundoPiso))} ${PALCO.fundoPiso} L${f1(xAt(xb, Y1))} ${Y1}`} />; })}
        {[0, 30, 72, 130, 200, 300, 440].map((d) => <path key={"q" + d} d={`M${X0} ${PALCO.fundoPiso + d} L${X1} ${PALCO.fundoPiso + d}`} />)}
      </g>
      <path d={`M${X0} ${PALCO.fundoPiso} L${X1} ${PALCO.fundoPiso}`} stroke={CIANO} strokeWidth={4} opacity={0.7} />
      <path d={`M${X0} ${PALCO.beira} L${X1} ${PALCO.beira}`} stroke={CIANO} strokeWidth={4} opacity={0.5} />
      {/* holofote vira anel de leitura */}
      <ellipse cx={hx} cy={hy} rx={290} ry={64} fill={CIANO} opacity={0.12 * luz} />
      <ellipse cx={hx} cy={hy} rx={290} ry={64} fill="none" stroke={CIANO} strokeWidth={4} opacity={0.6 * luz} strokeDasharray="20 12" />
      <path d={`M${960 - 20} 120 L${hx - 260} ${hy} L${hx + 260} ${hy} L${960 + 20} 120 Z`} fill={CIANO} opacity={0.06 * luz} />
      {/* varredura */}
      <rect x={X0} y={scan - 3} width={X1 - X0} height={6} fill={CIANO} opacity={0.5} />
      <rect x={X0} y={scan - 40} width={X1 - X0} height={40} fill={CIANO} opacity={0.08} />
      <Cortina a={a} lado={-1} raiox />
      <Cortina a={a} lado={1} raiox />
      <Bambinela a={a} raiox />
      {/* marcações de régua nas laterais */}
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i} opacity={0.7}>
          <path d={`M${PALCO.boca.x0 + 50} ${PALCO.chao - i * 80} l26 0 M${PALCO.boca.x1 - 50} ${PALCO.chao - i * 80} l-26 0`} stroke={CIANO} strokeWidth={3} />
          {i % 2 === 0 && <text x={PALCO.boca.x0 + 86} y={PALCO.chao - i * 80 + 7} fontFamily={FONTE.legenda} fontWeight={800} fontSize={18} fill={CIANO}>{i * 20}</text>}
        </g>
      ))}
      <text x={PALCO.boca.x1 - 60} y={250} textAnchor="end" fontFamily={FONTE.legenda} fontWeight={800} fontSize={26} fill={CIANO} opacity={0.6 + 0.4 * (Math.floor(a * 2) % 2)}>● RAIO-X</text>
    </g>
  );
};

/* ================================================================== FRENTE */
/** ribalta: lampadinhas na beira do palco (emissivas), por cima dos pés de quem chega perto da beira */
export const PalcoFrente: React.FC<{ a: number; modo?: "normal" | "raiox"; raiox?: number }> = ({ a, modo = "normal", raiox }) => {
  const k = raiox ?? (modo === "raiox" ? 1 : 0);
  const n = 18;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x = PALCO.boca.x0 + 40 + i * ((PALCO.boca.x1 - PALCO.boca.x0 - 80) / (n - 1)), y = PALCO.beira - 4;
        const pis = 0.75 + 0.25 * Math.sin(a * 5 + i * 1.3);
        const cor = mistura("#fff3a0", CIANO, k);
        return (
          <g key={i}>
            <Halo x={x} y={y - 10} r={34} cor={cor} op={0.45 * pis} />
            <path d={`M${x - 22} ${y + 8} L${x - 16} ${y - 14} L${x + 16} ${y - 14} L${x + 22} ${y + 8} Z`} fill={mistura("#3a3640", "#0a1a22", k)} stroke={k > 0.5 ? CIANO : C.linha} strokeWidth={3.5} strokeLinejoin="round" />
            <path d={`M${x - 12} ${y - 14} A12 10 0 0 1 ${x + 12} ${y - 14} Z`} fill={cor} stroke={C.linha} strokeWidth={2.5} opacity={0.6 + 0.4 * pis} />
          </g>
        );
      })}
    </g>
  );
};
