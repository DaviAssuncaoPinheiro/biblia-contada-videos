// Peças comuns do ep. 19 "Tem um pecado que Deus NÃO perdoa" (horizontal 1920x1080, 30 fps, ~91 s).
// VISUAL: ESTILO MASCOTE v2 caprichado (o do ep. 18: src/estilo/v2, Ov/Ps v2 do ep14) + papel/letreiros/carimbos do Tinta e Papel.
// ESTRUTURA: a dos 4 hits (claude/raiox-vencedores.md): quadro 0 CLARO com ovelha grande de frente, tese com NÃO em 2 s, objeto plantado.
// REGRA: cada módulo (planosN.tsx, extraN_*.tsx) só mexe no próprio arquivo e importa daqui / de elenco.tsx.
import React from "react";
import { Img, staticFile } from "remotion";
import { Etiqueta } from "../../estilo/tintaPapel";
import { q } from "../04-como-vai-ser-o-ceu/kit";
import { T, fala } from "./tempos";

export { H, S_, push, OndaVoz, Gloria } from "../08-o-que-deus-nao-pode/comum";
export { Ov, Ps, Escuro, ORA_O, ORA_P } from "../14-trombetas-nao-sao-o-fim/comum";
export type { Plano } from "../08-o-que-deus-nao-pode/comum";
export { Balao } from "../05-o-que-o-diabo-nao-pode/comum";
export { k01, PopIn, pk } from "../07-juizo-final/fx";

/** fundo PNG: "nome" = ep19/fundos · "epN/nome" = outro episódio (v2: ep14/ceuClaro, ep14/campo, ep18/diaRua, ep18/noiteQuarto…) · papelTopo/fibra = ep4 */
export const F: React.FC<{ n: string; style?: React.CSSProperties }> = ({ n, style }) => {
  const src = n === "papelTopo" || n === "fibra" ? `ep4/fundos/${n}` : n.includes("/") ? n.replace("/", "/fundos/") : `ep19/fundos/${n}`;
  return <Img src={staticFile(`${src}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, ...style }} />;
};

/** trechos com letreiro do item + rastreador na tela (canto sup. esquerdo, x < 800, y < 300): itens 1–3 e o fecho, menos a pausa EU QUERO */
export const comHud = (t: number) => t >= T.I1a - 0.2 && t < T.F4 - 0.1 && !(t >= T.P1 - 0.2 && t < T.I2a - 0.2);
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
