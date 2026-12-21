// PROVISÓRIO — o agente da parte 4 substitui este arquivo (mantendo os nomes exportados).
import type { Ap } from "../../estilo/apoio";
import { H, Plano, T } from "./comum";

const INICIO = [0, T.I1a - 0.12, T.I2a - 0.12, T.I3a - 0.12, T.I4a - 0.12, T.O1 - 0.12][4 - 1];
export const PLANOS_4: Plano[] = [
  { de: INICIO, cena: () => <H><text x={960} y={540} fontSize={80} textAnchor="middle">PARTE 4</text></H> },
];
export const APOIO_4: Ap[] = [];
export const ACENDE_4: number[] = [];
export const SFX_4: { t: number; sfx: string; forca?: number }[] = [];
