// Peças comuns aos planos do ep. 5: tipo Plano, câmera, atalhos de personagem, mãos (item 1, CTA e final).
import React from "react";
import { COR, Etiqueta, FONTE } from "../../estilo/tintaPapel";
import { Ovelha, OvelhaProps, Pessoa, PessoaProps, Pt } from "../../estilo/personagens";
import { amassa, SS } from "../../estilo/dinamica";
import { Cam3, camEntre, Em, ir, pisca, q } from "../04-como-vai-ser-o-ceu/kit";
import { MaoGrande, Sombra } from "../05-teste-dinamica/elenco";
import { Img, staticFile } from "remotion";
import { T } from "./tempos";

export type Plano = {
  de: number; virada?: boolean; cam?: (a: number, de: number, ate: number) => Cam3; tremor?: (a: number) => [number, number];
  cena: (a: number) => React.ReactNode; hud?: (a: number) => React.ReactNode;
};
export const push = (z0: number, z1: number, x0 = 960, y0 = 540, x1 = x0, y1 = y0) => (a: number, de: number, ate: number) => camEntre(a, de, ate, [z0, x0, y0], [z1, x1, y1]);
/** etiqueta; no topo durante os itens, empurra para a direita do letreiro/rastreador */
export const ET = (texto: string, t: number, x: number, y: number, tam = 60, rot = -2, cor?: string, fundo?: string) => {
  const noItem = t >= T.I1a && t < T.F3 && !(t >= T.M1 && t < T.I3a);
  if (y < 330 && noItem) {
    const w = texto.length * tam * 0.5 + tam * 0.9;
    if (x - w / 2 < 1060) x = Math.min(1080 + w / 2, 1880 - w / 2);
  }
  return <Etiqueta texto={texto} de={q(t)} x={x} y={y} tam={tam} rot={rot} cor={cor} fundo={fundo} />;
};
export const H: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>{children}</svg>;

const NOVOS = ["templo", "montanha", "tribunal", "cruz", "ringue", "deserto"];
/** fundo pré-renderizado (ep5 ou ep4) */
export const F: React.FC<{ n: string; style?: React.CSSProperties }> = ({ n, style }) => (
  <Img src={staticFile(`${NOVOS.includes(n) ? "ep5" : "ep4"}/fundos/${n}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, ...style }} />
);

type SomP = React.ComponentProps<typeof Sombra>;
/** Sombra posicionada (pés em x,y) com squash/stretch [sx,sy] */
export const Sb: React.FC<SomP & { x: number; y: number; s?: number; ss?: [number, number]; rot?: number; esp?: boolean; op?: number; extra?: React.ReactNode }> = ({ x, y, s = 1, ss = [1, 1], rot = 0, esp, op = 1, extra, ...p }) => (
  <Em x={x} y={y} s={s} rot={rot} espelho={esp} op={op}><SS s={ss}><Sombra {...p} />{extra}</SS></Em>
);
/** Ovelha posicionada */
export const Ov: React.FC<OvelhaProps & { x: number; y: number; s?: number; ss?: [number, number]; rot?: number; esp?: boolean; a: number; k?: number }> = ({ x, y, s = 1, ss = [1, 1], rot = 0, esp, a, k = 0, ...p }) => (
  <Em x={x} y={y} s={s} rot={rot} espelho={esp}><SS s={ss}><Ovelha piscar={pisca(a, k)} {...p} /></SS></Em>
);
/** Pessoa posicionada */
export const Ps: React.FC<Omit<PessoaProps, "id"> & { id: string; x: number; y: number; s?: number; ss?: [number, number]; rot?: number; esp?: boolean; a: number; k?: number; atras?: React.ReactNode; frente?: React.ReactNode }> = ({ x, y, s = 1, ss = [1, 1], rot = 0, esp, a, k = 0, atras, frente, ...p }) => (
  <Em x={x} y={y} s={s} rot={rot} espelho={esp}><SS s={ss}>{atras}<Pessoa piscar={pisca(a, k)} {...p} />{frente}</SS></Em>
);

/** balão de fala à mão (cauda aponta para `cauda`, relativo ao centro) */
export const Balao: React.FC<{ x: number; y: number; texto: string; k?: number; tam?: number; cauda?: Pt; cor?: string; fundo?: string; rot?: number }> = ({ x, y, texto, k = 1, tam = 54, cauda = [-80, 120], cor = COR.tinta, fundo = COR.papelClaro, rot = -2 }) => {
  if (k <= 0.01) return null;
  const linhas = texto.split("\n");
  const w = Math.max(...linhas.map((l) => l.length)) * tam * 0.52 + tam * 1.2, h = linhas.length * tam * 1.1 + tam * 0.8;
  return (
    <g filter="url(#tinta)" transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.6 + 0.4 * k})`} opacity={Math.min(1, k * 2)}>
      <path d={`M${-w / 2} ${-h / 2} Q0 ${-h / 2 - 14} ${w / 2} ${-h / 2} Q${w / 2 + 14} 0 ${w / 2} ${h / 2} L${cauda[0] * 0.3 + 30} ${h / 2} L${cauda[0]} ${cauda[1]} L${cauda[0] * 0.3 - 20} ${h / 2} L${-w / 2} ${h / 2} Q${-w / 2 - 14} 0 ${-w / 2} ${-h / 2} Z`}
        fill={fundo} stroke={COR.tinta} strokeWidth={5} strokeLinejoin="round" />
      {linhas.map((l, i) => <text key={i} x={0} y={-h / 2 + tam * 0.4 + tam * 1.1 * (i + 0.75)} fontFamily={FONTE.titulo} fontSize={tam} fill={cor} textAnchor="middle">{l}</text>)}
    </g>
  );
};

// ---------------------------------------------------------------- mãos (cenário fixo do item 1, CTA e final)
export const MJ: Pt = [1120, 770]; export const SM = 1.35;
export const MP: Pt = [1140, 381];
export const OV: Pt = [MJ[0] + 30 * SM, MJ[1] - 44 * SM];
export const TUFO: Pt = [MJ[0] - 175 * SM, MJ[1] - 62 * SM];

export const Maos: React.FC<{ fecha: number; sobe?: number; pai?: number | null; paiFecha?: number; ovelha?: React.ReactNode; atras?: React.ReactNode; firmeza?: number; tufo?: boolean; a: number }> = ({ fecha, sobe = 0, pai = null, paiFecha = 0.8, ovelha, atras, firmeza = 0, tufo, a }) => {
  const tr = firmeza * Math.sin(a * 70) * 2;
  return (
    <g>
      {atras}
      <g transform={`translate(${MJ[0] + tr} ${MJ[1] + sobe}) scale(${SM})`}><MaoGrande fecha={fecha} /></g>
      <g transform={`translate(${tr} ${sobe})`}>{ovelha}{tufo && <path d={`M${TUFO[0] + 50} ${TUFO[1] + 6} q-40 -30 -56 -4 q-22 4 -12 26 q10 22 40 10 q20 4 28 -10 z`} fill={COR.la} stroke={COR.tinta} strokeWidth={4} />}</g>
      <g transform={`translate(${MJ[0] + tr} ${MJ[1] + sobe}) scale(${SM})`}><MaoGrande fecha={fecha} parte="frente" /></g>
      {pai !== null && (
        <g transform={`translate(${MP[0]} ${MP[1] + pai}) scale(${SM} ${-SM})`} opacity={0.95}>
          <MaoGrande luz fecha={paiFecha} /><MaoGrande luz fecha={paiFecha} parte="frente" />
        </g>
      )}
    </g>
  );
};
/** ovelha sobre a palma (com squash nos sustos e no pouso) */
export const OvelhaNaMao: React.FC<{ a: number; expr?: OvelhaProps["expr"]; contatos?: number[]; olho?: Pt; dy?: number; extra?: Partial<OvelhaProps> }> = ({ a, expr = "feliz", contatos = [], olho = [0, 0], dy = 0, extra }) => {
  const [sx, sy] = amassa(a, contatos, 0.2);
  return (
    <g transform={`translate(${OV[0]} ${OV[1] + dy})`}>
      <SS s={[sx, sy]}><g transform="scale(0.78)"><Ovelha id="omao" expr={expr} olho={olho} piscar={pisca(a, 1)} {...extra} /></g></SS>
    </g>
  );
};

/** número de segundos entre t e a com trava [0,1] — atalho */
export const k01 = (a: number, t0: number, t1: number) => ir(a, t0, t1, 0, 1);
