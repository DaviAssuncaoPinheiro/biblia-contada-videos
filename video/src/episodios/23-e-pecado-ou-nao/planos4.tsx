// Planos do ep. 23 — PARTE 4 (provisório; o agente da parte 4 substitui este arquivo).
import React from "react";
import type { Ap } from "../../estilo/apoio";
import { INICIO_PARTE, Plano, T_VER } from "./comum";
import { CarimboVeredito, CartaoPergunta, PERGUNTAS, SalaTia, Tia } from "./quiz";

const V: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);
const n0 = [0, 0, 1, 3, 5, 6, 8, 10][4];

export const PLANOS_4: Plano[] = [
  {
    de: INICIO_PARTE[4],
    cena: (a) => (
      <V>
        <SalaTia a={a} />
        <g filter="url(#t2)"><Tia id="tia4" x={1400} y={1000} s={1.5} a={a} expr="firme" maoD={[96, -250]} /></g>
        {n0 > 0 && <CartaoPergunta n={n0} a={a} de={INICIO_PARTE[4] + 0.3} x={1060} />}
        {n0 > 0 && <CarimboVeredito tipo={PERGUNTAS[n0 - 1].v} a={a} de={T_VER[n0]} x={760} y={560} />}
      </V>
    ),
  },
];
export const APOIO_4: Ap[] = [];
export const SFX_4: { t: number; sfx: string; forca?: number }[] = [];
