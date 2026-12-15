// Registro de composições do grupo "Elenco2" (grupo B: Gosmo, Tijolinho, Micróbio, Gota).
import type { Reg } from "./registroElenco";
import { FolhaGosmo, FolhaTijolinho, FolhaMicrobio, FolhaGota, MovGosmo, MovTijolinho, MovMicrobio, MovGota } from "./grupoB";
export const REG_ELENCO2: Reg[] = [
  { id: "FolhaGosmo", component: FolhaGosmo, frames: 1 },
  { id: "FolhaTijolinho", component: FolhaTijolinho, frames: 1 },
  { id: "FolhaMicrobio", component: FolhaMicrobio, frames: 1 },
  { id: "FolhaGota", component: FolhaGota, frames: 1 },
  { id: "MovGosmo", component: MovGosmo, frames: 210 },
  { id: "MovTijolinho", component: MovTijolinho, frames: 240 },
  { id: "MovMicrobio", component: MovMicrobio, frames: 240 },
  { id: "MovGota", component: MovGota, frames: 240 },
];
