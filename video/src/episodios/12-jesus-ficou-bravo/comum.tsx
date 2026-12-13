// Peças comuns aos planos do ep. 12: reaproveita as do ep. 10/11 e ajusta a etiqueta que desvia do HUD.
import { Etiqueta } from "../../estilo/tintaPapel";
import { q } from "../04-como-vai-ser-o-ceu/kit";
import { T } from "./tempos";

export { H, Ov, Ps, S_, push, Gloria, OndaVoz, F, Ate, ORA_O, ORA_P } from "../10-oracao-que-deus-nao-ouve/comum";
export type { Plano } from "../10-oracao-que-deus-nao-ouve/comum";

/** trechos com letreiro + rastreador na tela (itens, fora da pausa e do "comenta") */
export const noItem = (t: number) => t >= T.I1a - 0.2 && t < T.F1 && !(t >= T.P1 - 0.2 && t < T.I2a - 0.2) && !(t >= T.M1 - 0.2 && t < T.I4a - 0.2);

/** etiqueta; no topo durante os itens, empurra para a direita do letreiro/rastreador */
export const ET = (texto: string, t: number, x: number, y: number, tam = 60, rot = -2, cor?: string, fundo?: string) => {
  if (y < 330 && noItem(t)) {
    const w = texto.length * tam * 0.5 + tam * 0.9;
    if (x - w / 2 < 1060) x = Math.min(1080 + w / 2, 1880 - w / 2);
  }
  return <Etiqueta texto={texto} de={q(t)} x={x} y={y} tam={tam} rot={rot} cor={cor} fundo={fundo} />;
};
