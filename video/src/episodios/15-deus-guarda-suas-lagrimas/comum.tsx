// Peças comuns do ep. 15 (ESTILO MASCOTE, molde do ep. 14): mesmos atalhos dos episódios anteriores (Ov, Ps, S_, H, F, ET),
// mas a ovelha e as pessoas são as do v2 (src/estilo/v2). `olho` continua em pixels como no v1 e vira `olhar` + `vira`.
import React from "react";
import { Img, staticFile } from "remotion";
import { Etiqueta } from "../../estilo/tintaPapel";
import { SS } from "../../estilo/dinamica";
import { Ovelha2, Ovelha2Props } from "../../estilo/v2/ovelha2";
import { Pessoa2, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Em, pisca, q } from "../04-como-vai-ser-o-ceu/kit";
import { T } from "./tempos";

export { H, S_, push, OndaVoz } from "../08-o-que-deus-nao-pode/comum";
export type { Plano } from "../08-o-que-deus-nao-pode/comum";
export { k01, PopIn, pk } from "../07-juizo-final/fx";
type Pt = [number, number];
const lim = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** fundo: "nome" = ep15 (estilo mascote) · "epN/nome" = outro episódio · papelTopo/fibra = ep4 */
export const F: React.FC<{ n: string; style?: React.CSSProperties }> = ({ n, style }) => {
  const src = n === "papelTopo" || n === "fibra" ? `ep4/fundos/${n}` : n.includes("/") ? n.replace("/", "/fundos/") : `ep15/fundos/${n}`;
  return <Img src={staticFile(`${src}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, ...style }} />;
};

type Pos = { x: number; y: number; s?: number; ss?: Pt; rot?: number; esp?: boolean; a: number; k?: number; olho?: Pt; pulo?: number };
/** Ovelha v2 posicionada (pisca sozinha) */
export const Ov: React.FC<Omit<Ovelha2Props, "olhar"> & Pos> = ({ x, y, s = 1, ss = [1, 1], rot = 0, esp, a, k = 1, olho = [0, 0], pulo = 0, vira, ...p }) => (
  <Em x={x} y={y - pulo * s} s={s} rot={rot} espelho={esp}><SS s={ss}>
    <Ovelha2 piscar={pisca(a, k)} olhar={[lim(olho[0] * 0.16, -3.5, 3.5), lim(olho[1] * 0.16, -3.5, 3.5)]} vira={vira ?? lim(olho[0] / 26, -1, 1) * 0.7} {...p} />
  </SS></Em>
);
/** Pessoa v2 posicionada */
export const Ps: React.FC<Pessoa2Props & Omit<Pos, "pulo"> & { atras?: React.ReactNode; frente?: React.ReactNode }> = ({ x, y, s = 1, ss = [1, 1], rot = 0, esp, a, k = 2, olho = [0, 0], vira, atras, frente, ...p }) => (
  <Em x={x} y={y} s={s} rot={rot} espelho={esp}><SS s={ss}>{atras}<Pessoa2 piscar={pisca(a, k)} vira={vira ?? lim(olho[0] / 26, -1, 1) * 0.7} {...p} />{frente}</SS></Em>
);

/** trechos com letreiro + rastreador na tela */
export const noItem = (t: number) => t >= T.I1a - 0.2 && t < T.F1 && !(t >= T.P1 - 0.2 && t < T.I2a - 0.2) && !(t >= T.M1 - 0.2 && t < T.I3a - 0.2);
/** etiqueta; no topo durante os itens, desvia do letreiro/rastreador */
export const ET = (texto: string, t: number, x: number, y: number, tam = 60, rot = -2, cor?: string, fundo?: string) => {
  if (y < 330 && noItem(t)) {
    const w = texto.length * tam * 0.5 + tam * 0.9;
    if (x - w / 2 < 1060) x = Math.min(1080 + w / 2, 1880 - w / 2);
  }
  return <Etiqueta texto={texto} de={q(t)} x={x} y={y} tam={tam} rot={rot} cor={cor} fundo={fundo} />;
};
/** escurecimento de cena (0..1) */
export const Escuro: React.FC<{ k: number; cor?: string }> = ({ k, cor = "#1c1a2a" }) => (k > 0 ? <rect x={-200} y={-200} width={2320} height={1480} fill={cor} opacity={k} /> : null);
export const ORA_O = { maoE: [-10, -100] as Pt, maoD: [10, -100] as Pt };
export const ORA_P = { maoE: [-12, -196] as Pt, maoD: [12, -196] as Pt };
import { fala } from "./tempos";
/** boca sincronizada com um ou mais blocos da narração */
export const boca = (a: number, ...bs: string[]) => Math.max(...bs.map((b) => fala(b, a)));
