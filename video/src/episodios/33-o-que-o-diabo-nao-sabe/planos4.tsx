import type { Ap } from "../../estilo/apoio";
import { INI, Ov, Plano, Sfx, V } from "./comum";
import { Campo27 } from "../27-nao-vai-existir-no-ceu/kit27";
// provisório
export const PLANOS_4: Plano[] = [{ de: INI.i2, virada: true, cena: (a) => <V><Campo27 id="p4" /><Ov id="p4o" a={a} k={1} x={960} y={1050} s={2} /></V> }];
export const APOIO_4: Ap[] = [];
export const SFX_4: Sfx[] = [];
void INI;
