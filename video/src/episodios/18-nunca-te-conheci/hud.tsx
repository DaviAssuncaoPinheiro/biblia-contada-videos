// Posição da chave "1 PALAVRA" pendurada no HUD (canto superior, à direita do rastreador), do fim do H4 até o I4a.
// planos1 (gancho) anima a chave voando ATÉ aqui, chegando em KEY_HUD_T; planos5 (item 4) a tira daqui a partir de T.I4a.
import { T, w } from "./comum";
export const KEY_HUD = { x: 870, y: 64, s: 0.34 } as const;
export const KEY_HUD_T = w("H4", "porta.") + 0.55;
export const KEY_HUD_ATE = T.I4a + 0.4;
