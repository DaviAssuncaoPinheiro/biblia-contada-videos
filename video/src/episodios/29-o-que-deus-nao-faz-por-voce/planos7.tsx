import type { Ap } from "../../estilo/apoio";
import { INI, Ov, Plano, Sfx, V } from "./comum";
import { Campo27 } from "../27-nao-vai-existir-no-ceu/kit27";
// provisório
export const PLANOS_7: Plano[] = [{ de: INI.final, virada: true, cena: (a) => <V><Campo27 id="p7" /><Ov id="p7o" a={a} k={1} x={960} y={1050} s={2} /></V> }];
export const APOIO_7: Ap[] = [];
export const SFX_7: Sfx[] = [];
void INI;
