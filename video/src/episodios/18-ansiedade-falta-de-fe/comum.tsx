// Peças comuns do ep. 18 "Ansiedade é falta de fé? Não." (horizontal 1920x1080, ESTILO MASCOTE v2 + papel/letreiros do Tinta e Papel).
// Mesmos atalhos do ep. 14 (Ov, Ps, S_, H, ET, push, Escuro, boca), com fundos próprios em public/ep18/fundos.
// REGRA: cada módulo (elenco*.tsx, cenarios.tsx, planosN.tsx) só mexe no próprio arquivo e importa daqui.
import React from "react";
import { Img, staticFile } from "remotion";
import { Etiqueta } from "../../estilo/tintaPapel";
import { q } from "../04-como-vai-ser-o-ceu/kit";
import { T, fala } from "./tempos";

export { H, S_, push, OndaVoz, Gloria } from "../08-o-que-deus-nao-pode/comum";
export type { Plano } from "../08-o-que-deus-nao-pode/comum";
export { Ov, Ps, Escuro, ORA_O, ORA_P } from "../14-trombetas-nao-sao-o-fim/comum";
export { k01, PopIn, pk } from "../07-juizo-final/fx";

/** fundo pré-renderizado: "nome" = ep18 · "epN/nome" = outro episódio · papelTopo/fibra = ep4 */
export const F: React.FC<{ n: string; style?: React.CSSProperties }> = ({ n, style }) => {
  const src = n === "papelTopo" || n === "fibra" ? `ep4/fundos/${n}` : n.includes("/") ? n.replace("/", "/fundos/") : `ep18/fundos/${n}`;
  return <Img src={staticFile(`${src}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, ...style }} />;
};

/** trechos com letreiro do item + rastreador na tela (x < 790, y < 300): itens, menos a pausa "eu quero" e o pedido de comentário */
export const comHud = (t: number) =>
  t >= T.I1a - 0.2 && t < T.F1 - 0.1 && !(t >= T.P1 - 0.2 && t < T.I2a - 0.2) && !(t >= T.M1 - 0.2 && t < T.I3a - 0.2);
/** etiqueta; no topo durante os itens, desvia do letreiro/rastreador */
export const ET = (texto: string, t: number, x: number, y: number, tam = 60, rot = -2, cor?: string, fundo?: string) => {
  if (y < 330 && comHud(t)) {
    const w = texto.length * tam * 0.5 + tam * 0.9;
    if (x - w / 2 < 1060) x = Math.min(1080 + w / 2, 1880 - w / 2);
  }
  return <Etiqueta texto={texto} de={q(t)} x={x} y={y} tam={tam} rot={rot} cor={cor} fundo={fundo} />;
};
/** boca sincronizada com um ou mais blocos da narração (0..1) */
export const boca = (a: number, ...bs: string[]) => Math.max(...bs.map((b) => fala(b, a)));
