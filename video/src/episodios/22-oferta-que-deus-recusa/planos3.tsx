// PROVISÓRIO — o agente da parte 3 substitui este arquivo (mantendo os nomes exportados).
import type { Ap } from "../../estilo/apoio";
import { H, Plano, T } from "./comum";

const INICIO = [0, T.I1a - 0.12, T.I2a - 0.12, T.I3a - 0.12, T.I4a - 0.12, T.O1 - 0.12][3 - 1];
export const PLANOS_3: Plano[] = [
  { de: INICIO, cena: () => <H><text x={960} y={540} fontSize={80} textAnchor="middle">PARTE 3</text></H> },
];
export const APOIO_3: Ap[] = [];
export const ACENDE_3: number[] = [];
export const SFX_3: { t: number; sfx: string; forca?: number }[] = [];
