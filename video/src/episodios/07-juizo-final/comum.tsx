// Peças comuns aos planos do ep. 7: tipo Plano, câmera, fundos, atalhos de personagem.
import React from "react";
import { Img, staticFile } from "remotion";
import { COR, Etiqueta } from "../../estilo/tintaPapel";
import { Ovelha, OvelhaProps, Pessoa, PessoaProps } from "../../estilo/personagens";
import { SS } from "../../estilo/dinamica";
import { Cam3, camEntre, Em, pisca, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Raios } from "../../estilo/pecas";
import { Sombra } from "../05-teste-dinamica/elenco";
import { Bode, Morte } from "./elenco";
import { T } from "./tempos";

export { Balao } from "../05-o-que-o-diabo-nao-pode/comum";

export type Plano = {
  de: number; virada?: boolean; cam?: (a: number, de: number, ate: number) => Cam3; tremor?: (a: number) => [number, number];
  cena: (a: number) => React.ReactNode; hud?: (a: number) => React.ReactNode;
};
export const push = (z0: number, z1: number, x0 = 960, y0 = 540, x1 = x0, y1 = y0) => (a: number, de: number, ate: number) => camEntre(a, de, ate, [z0, x0, y0], [z1, x1, y1]);

/** etiqueta; no topo durante os itens, empurra para a direita do letreiro/rastreador */
export const ET = (texto: string, t: number, x: number, y: number, tam = 60, rot = -2, cor?: string, fundo?: string) => {
  const noItem = t >= T.I1a - 0.2 && t < T.R1 && !(t >= T.M1 - 0.2 && t < T.I5a - 0.2) && !(t >= T.S1 - 0.2 && t < T.I3a - 0.2);
  if (y < 330 && noItem) {
    const w = texto.length * tam * 0.5 + tam * 0.9;
    if (x - w / 2 < 1060) x = Math.min(1080 + w / 2, 1880 - w / 2);
  }
  return <Etiqueta texto={texto} de={q(t)} x={x} y={y} tam={tam} rot={rot} cor={cor} fundo={fundo} />;
};
export const H: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>{children}</svg>;

const EP7 = ["telhados", "vila", "monte", "pretorio", "golgota", "tronoBranco", "tronoGloria", "pasto", "mar", "casa", "lago", "novaTerra"];
const EP6 = ["rio", "nebo", "vale", "guerra", "trono", "quarto"];
const EP5 = ["templo", "montanha", "tribunal", "cruz", "ringue", "deserto"];
/** fundo pré-renderizado (ep7, ep6, ep5 ou ep4) */
export const F: React.FC<{ n: string; style?: React.CSSProperties }> = ({ n, style }) => (
  <Img src={staticFile(`${EP7.includes(n) ? "ep7" : EP6.includes(n) ? "ep6" : EP5.includes(n) ? "ep5" : "ep4"}/fundos/${n}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, ...style }} />
);
/** camada SVG ao vivo com o filtro de tinta */
export const S_: React.FC<{ children: React.ReactNode; tinta?: boolean }> = ({ children, tinta = true }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{tinta ? <g filter="url(#tinta)">{children}</g> : children}</svg>
);

type SomP = React.ComponentProps<typeof Sombra>;
/** Sombra (diabo) posicionada (pés em x,y) com squash/stretch */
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
type BodeP = React.ComponentProps<typeof Bode>;
/** Bode posicionado */
export const Bd: React.FC<BodeP & { x: number; y: number; s?: number; ss?: [number, number]; rot?: number; esp?: boolean; a: number; k?: number }> = ({ x, y, s = 1, ss = [1, 1], rot = 0, esp, a, k = 3, ...p }) => (
  <Em x={x} y={y} s={s} rot={rot} espelho={esp}><SS s={ss}><Bode piscar={pisca(a, k)} {...p} /></SS></Em>
);
type MorteP = React.ComponentProps<typeof Morte>;
/** Morte posicionada */
export const Mt: React.FC<MorteP & { x: number; y: number; s?: number; ss?: [number, number]; rot?: number; esp?: boolean }> = ({ x, y, s = 1, ss = [1, 1], rot = 0, esp, ...p }) => (
  <Em x={x} y={y} s={s} rot={rot} espelho={esp}><SS s={ss}><Morte {...p} /></SS></Em>
);

/** luz divina (sem rosto): brilho + raios girando devagar */
export const Gloria: React.FC<{ a: number; x: number; y: number; r?: number; pulso?: number }> = ({ a, x, y, r = 300, pulso = 0 }) => (
  <g>
    <Brilho cx={x} cy={y} rx={r * 1.6 * (1 + pulso * 0.15)} ry={r * 1.6 * (1 + pulso * 0.15)} cor="#fff3c4" op={0.9} />
    <g transform={`rotate(${a * 6} ${x} ${y})`}><Raios cx={x} cy={y} r0={r * 0.4} r1={r * (1.5 + pulso * 0.4)} n={40} op={0.5} achata={1} /></g>
    <circle cx={x} cy={y} r={r * 0.42 * (1 + pulso * 0.1)} fill="#fffaf0" stroke={COR.ouro} strokeWidth={6} />
  </g>
);

/** pontinhos de luz subindo (oração) entre (x,y) e o alto */
export const OracaoSobe: React.FC<{ a: number; de: number; x: number; y: number; n?: number; alt?: number }> = ({ a, de, x, y, n = 7, alt = 520 }) => {
  if (a < de) return null;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const t = ((a - de) * 0.45 + i / n) % 1;
        const px = x + Math.sin(t * 6 + i) * 40 * t, py = y - t * alt;
        return <g key={i} opacity={Math.sin(t * Math.PI)}><circle cx={px} cy={py} r={14} fill="#fff3c4" opacity={0.6} /><circle cx={px} cy={py} r={6} fill="#fffaf0" stroke={COR.ouro} strokeWidth={2} /></g>;
      })}
    </g>
  );
};
