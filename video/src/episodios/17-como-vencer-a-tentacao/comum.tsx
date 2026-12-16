// Peças comuns aos planos do ep. 17 (visual v1 "Tinta e Papel", o dos hits): tipo Plano, fundos, atalhos, HUD.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { Etiqueta } from "../../estilo/tintaPapel";
import { q } from "../04-como-vai-ser-o-ceu/kit";
import { T } from "./tempos";

export { H, Ov, Ps, S_, push, Gloria, OndaVoz } from "../08-o-que-deus-nao-pode/comum";
export type { Plano } from "../08-o-que-deus-nao-pode/comum";

/** trechos em que o HUD de item (letreiro + rastreador, x < 790 e y < 300) está na tela: itens, menos a pausa "eu quero" e o pedido "corri" */
export const comHud = (t: number) =>
  t >= T.I1a - 0.2 && t < T.F1 && !(t >= T.P1 - 0.2 && t < T.I2a - 0.2) && !(t >= T.M1 - 0.2 && t < T.I3a - 0.2);

/** etiqueta; no topo durante os itens, empurra para a direita do letreiro/rastreador */
export const ET = (texto: string, t: number, x: number, y: number, tam = 60, rot = -2, cor?: string, fundo?: string) => {
  if (y < 330 && comHud(t)) {
    const w = texto.length * tam * 0.5 + tam * 0.9;
    if (x - w / 2 < 1060) x = Math.min(1080 + w / 2, 1880 - w / 2);
  }
  return <Etiqueta texto={texto} de={q(t)} x={x} y={y} tam={tam} rot={rot} cor={cor} fundo={fundo} />;
};

/** fundo pré-renderizado de qualquer episódio: "epN/nome" (papelTopo/fibra sem pasta = ep4) */
export const F: React.FC<{ n: string; style?: React.CSSProperties }> = ({ n, style }) => {
  const src = n.includes("/") ? n.replace("/", "/fundos/") : `ep4/fundos/${n}`;
  return <Img src={staticFile(`${src}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, ...style }} />;
};

/** mostra os filhos só até o instante t (s) */
export const Ate: React.FC<{ t: number; children: React.ReactNode }> = ({ t, children }) => {
  const f = useCurrentFrame();
  return f < q(t) ? <>{children}</> : null;
};
