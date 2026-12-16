// HUD 1·2·3 (canto superior esquerdo, caixa x 30–560, y 24–130): progresso das "3 diferenças" das cenas 3–6.
// Entra quando as cartas da cena 2 voam pro canto (15,6 s), destaca a diferença ativa, marca as feitas com ✓ e sai na tela-resumo.
import React from "react";
import { c01, ir, mola } from "../base";
import { largTexto } from "../fx";
import { CartaMini } from "../props2";

const PAL = ["MÚSCULO", "TAMANHO", "HORMÔNIOS"];
const INI = [16.0, 29.2, 40.8]; // "Um:", "Dois:", "Três:"
const FIM = 60.1, SAI = 70.2;

export const HudTres: React.FC<{ a: number }> = ({ a }) => {
  if (a < 15.5 || a > SAI + 0.4) return null;
  const ent = mola(a, 15.55, 14, 8);
  const op = 1 - c01((a - SAI) / 0.3);
  const S = 0.72;
  let x = 0;
  const itens = PAL.map((p, i) => {
    const revelada = a >= INI[i];
    const ativo = revelada && a < (INI[i + 1] ?? FIM) ? ir(a, INI[i], INI[i] + 0.25, 0, 1) * (1 - ir(a, (INI[i + 1] ?? FIM) - 0.2, INI[i + 1] ?? FIM, 0, 1)) : 0;
    const feito = a >= (INI[i + 1] ?? FIM) ? ir(a, INI[i + 1] ?? FIM, (INI[i + 1] ?? FIM) + 0.3, 0, 1) : 0;
    const txt = revelada ? p : "?";
    const w = (largTexto(txt, "lon") * 30 + 72) * (1 + 0.16 * ativo) + 34;
    const cx = x;
    x += w + 8;
    const pop = mola(a, 15.55 + i * 0.08, 14, 8);
    return (
      <g key={i} transform={`translate(${cx + 34} 0) scale(${0.6 + 0.4 * pop})`}>
        <CartaMini num={i + 1} palavra={txt} ativo={ativo} feito={feito} a={a} />
      </g>
    );
  });
  const esc = Math.min(S, 520 / Math.max(1, x));
  return (
    <g transform={`translate(${40 + 34 * esc} ${70}) scale(${esc})`} opacity={op * c01(ent * 1.5)}>
      {itens}
    </g>
  );
};
