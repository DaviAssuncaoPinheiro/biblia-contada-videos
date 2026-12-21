// PROVISÓRIO — o agente da parte 5 substitui este arquivo (mantendo os nomes exportados).
import type { Ap } from "../../estilo/apoio";
import { H, Plano, T } from "./comum";

const INICIO = [0, T.I1a - 0.12, T.I2a - 0.12, T.I3a - 0.12, T.I4a - 0.12, T.O1 - 0.12][5 - 1];
export const PLANOS_5: Plano[] = [
  { de: INICIO, cena: () => <H><text x={960} y={540} fontSize={80} textAnchor="middle">PARTE 5</text></H> },
];
export const APOIO_5: Ap[] = [];
export const ACENDE_5: number[] = [];
export const SFX_5: { t: number; sfx: string; forca?: number }[] = [];
