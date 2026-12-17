// Folhas de modelo do ep. 18 (personagens, objetos e cenários) para revisão por imagem.
// Cada agente acrescenta as SUAS folhas no próprio arquivo (folhas_elenco.tsx, folhas_cenarios.tsx); ids "Folha18-<nome>".
import React from "react";
import { FOLHAS_ELENCO } from "./folhas_elenco";
import { FOLHAS_CENARIOS } from "./folhas_cenarios";
export type Folha = { id: string; C: React.FC; quadros?: number };
export const FOLHAS18: Folha[] = [...FOLHAS_ELENCO, ...FOLHAS_CENARIOS];
