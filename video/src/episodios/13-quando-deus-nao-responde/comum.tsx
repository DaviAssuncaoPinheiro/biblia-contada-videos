// Peças comuns aos planos do ep. 13: reaproveita as do ep. 10/12 e ajusta a etiqueta que desvia do HUD.
import React from "react";
import { Etiqueta } from "../../estilo/tintaPapel";
import { q } from "../04-como-vai-ser-o-ceu/kit";
import { T } from "./tempos";

export { H, Ov, Ps, S_, push, Gloria, OndaVoz, F, Ate, ORA_O, ORA_P } from "../10-oracao-que-deus-nao-ouve/comum";
export type { Plano } from "../10-oracao-que-deus-nao-ouve/comum";

/** trechos com letreiro + rastreador na tela (itens, fora da pausa e do "comenta") */
export const noItem = (t: number) => t >= T.I1a - 0.2 && t < T.F1 && !(t >= T.P1 - 0.2 && t < T.I2a - 0.2) && !(t >= T.M1 - 0.2 && t < T.I3a - 0.2);

/** etiqueta; no topo durante os itens, empurra para a direita do letreiro/rastreador */
export const ET = (texto: string, t: number, x: number, y: number, tam = 60, rot = -2, cor?: string, fundo?: string) => {
  if (y < 330 && noItem(t)) {
    const w = texto.length * tam * 0.5 + tam * 0.9;
    if (x - w / 2 < 1060) x = Math.min(1080 + w / 2, 1880 - w / 2);
  }
  return <Etiqueta texto={texto} de={q(t)} x={x} y={y} tam={tam} rot={rot} cor={cor} fundo={fundo} />;
};

/** escurecimento de cena (0..1) por cima de tudo, sem tirar o traço */
export const Escuro: React.FC<{ k: number; cor?: string }> = ({ k, cor = "#1c1a2a" }) => (k > 0 ? <rect x={-200} y={-200} width={2320} height={1480} fill={cor} opacity={k} /> : null);
