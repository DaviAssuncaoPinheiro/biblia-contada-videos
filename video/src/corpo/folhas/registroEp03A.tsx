// Registro de composições (folhas de modelo / testes de movimento) do ep. 03 — lote A. Só o agente do lote A edita.
// Elenco interno do intestino: Capitão Cápsula + arsenal, Florinhas, Infecta, Levedo, Bombadão, Glóbi repórter (folhas em ./ep03_a.tsx).
import type { Reg } from "./registroElenco";
import {
  Ep03FolhaArsenal, Ep03FolhaBombadao, Ep03FolhaCapitao, Ep03FolhaFlorinha, Ep03FolhaGlobiReporter, Ep03FolhaInfecta, Ep03FolhaLevedo,
  Ep03MovBombadao, Ep03MovCapitao, Ep03MovFlorinha, Ep03MovGlobiReporter, Ep03MovInfecta, Ep03MovLevedo,
} from "./ep03_a";
export const REG_EP03_A: Reg[] = [
  { id: "Ep03FolhaCapitao", component: Ep03FolhaCapitao, frames: 1 },
  { id: "Ep03FolhaArsenal", component: Ep03FolhaArsenal, frames: 1 },
  { id: "Ep03FolhaFlorinha", component: Ep03FolhaFlorinha, frames: 1 },
  { id: "Ep03FolhaInfecta", component: Ep03FolhaInfecta, frames: 1 },
  { id: "Ep03FolhaLevedo", component: Ep03FolhaLevedo, frames: 1 },
  { id: "Ep03FolhaBombadao", component: Ep03FolhaBombadao, frames: 1 },
  { id: "Ep03FolhaGlobiReporter", component: Ep03FolhaGlobiReporter, frames: 1 },
  { id: "Ep03MovCapitao", component: Ep03MovCapitao, frames: 240 },
  { id: "Ep03MovFlorinha", component: Ep03MovFlorinha, frames: 240 },
  { id: "Ep03MovInfecta", component: Ep03MovInfecta, frames: 240 },
  { id: "Ep03MovLevedo", component: Ep03MovLevedo, frames: 240 },
  { id: "Ep03MovBombadao", component: Ep03MovBombadao, frames: 240 },
  { id: "Ep03MovGlobiReporter", component: Ep03MovGlobiReporter, frames: 240 },
];
