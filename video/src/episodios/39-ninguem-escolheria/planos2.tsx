import type { Ap } from "../../estilo/apoio";
import { INI, Ov, Plano, Sfx, V } from "./comum";
import { Campo27 } from "../27-nao-vai-existir-no-ceu/kit27";
// provisório
export const PLANOS_2: Plano[] = [{ de: INI.i1, virada: true, cena: (a) => <V><Campo27 id="p2" /><Ov id="p2o" a={a} k={1} x={960} y={1050} s={2} /></V> }];
export const APOIO_2: Ap[] = [];
export const SFX_2: Sfx[] = [];
void INI;
