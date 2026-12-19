// Curto 09 — estado ÚNICO do rastreador das 4 portinhas (todos os módulos usam isto, para não pular de um plano pro outro).
// Uso no hud de um Plano: hud: (a) => <><Rastreador9 a={a} visivel={...} />{/* letreiro etc. */}</>
// Portinha i abre (0→1 em 0,5 s) quando o número do item é falado; em "Deus" (F1) todas fecham e ficam douradas.
// Aparece (pop) em H4 "quatro". visivel: o módulo passa 0 enquanto houver letreiro/placa grande no topo.
import React from "react";
import { w, ir } from "./comum";
import { RastreadorPortas } from "./elenco_portas";

export const ABRE_PORTINHA = [w("A1", "Um"), w("B1", "Dois"), w("D1", "Três"), w("E1", "Quatro")];
export const APARECE_RASTREADOR = w("H4", "quatro");
export const DOURA_RASTREADOR = w("F1", "Deus");

export const estadoRastreador = (a: number) => {
  const dour = ir(a, DOURA_RASTREADOR - 0.3, DOURA_RASTREADOR + 0.3, 0, 1);
  const abertas = ABRE_PORTINHA.map((t) => ir(a, t, t + 0.5, 0, 1) * (1 - dour)) as [number, number, number, number];
  return { abertas, douradas: dour, aparece: ir(a, APARECE_RASTREADOR, APARECE_RASTREADOR + 0.25, 0, 1) };
};

export const Rastreador9: React.FC<{ a: number; visivel?: number }> = ({ a, visivel = 1 }) => {
  const e = estadoRastreador(a);
  const v = Math.min(visivel, e.aparece);
  if (v <= 0) return null;
  return <RastreadorPortas a={a} abertas={e.abertas} douradas={e.douradas} visivel={v} id="r9" />;
};
