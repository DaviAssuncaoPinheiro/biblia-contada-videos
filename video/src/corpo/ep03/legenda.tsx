// Legenda-guia do ep. 03 (tempos reais da narração em roteiro.ts).
import React from "react";
import { Legenda } from "../fx";
import { FALAS } from "./roteiro";
export const LegendaEp03: React.FC<{ a: number }> = ({ a }) => <Legenda a={a} falas={FALAS} />;
