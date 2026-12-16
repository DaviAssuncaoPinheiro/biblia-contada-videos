// Legenda-guia do ep. 02 (fala planejada; quando a voz existir, os tempos vêm de audio/falas.json → roteiro.ts).
import React from "react";
import { Legenda } from "../fx";
import { FALAS } from "./roteiro";
export const LegendaEp02: React.FC<{ a: number }> = ({ a }) => <Legenda a={a} falas={FALAS} />;
