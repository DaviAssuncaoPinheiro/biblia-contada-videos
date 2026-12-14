// ficha de personagem do Tentador (teste visual). Composição: FichaTentador (mudo, 1 quadro).
// uso (na pasta video/): ENTRY=src/curtos/04-salmo-91/dev/ficha.tsx node tools/stills.mjs FichaTentador <prefixo> 0 1
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { Tentador2, Garra } from "../elenco";
import type { Plano } from "../comum";
const POSES: [number, number, React.ComponentProps<typeof Tentador2>, string][] = [
  [290, 640, { id: "f1", expr: "sorri", maoE: [-58, -132], maoD: [110, -170], dedoD: true, rabo: 0.5 }, "sorri"],
  [790, 640, { id: "f2", expr: "fala", boca: 0.8, vira: -0.3, maoE: [-40, -214], fechaE: 0.6, maoD: [96, -300], dedoD: true, incl: 6 }, "fala"],
  [290, 1190, { id: "f3", expr: "bravo", maoE: [-96, -170], maoD: [96, -170], fechaE: 1, fechaD: 1 }, "bravo"],
  [790, 1190, { id: "f4", expr: "recua", vira: 0.4, olhar: 0.8, maoE: [-100, -300], maoD: [60, -150], rabo: -0.8 }, "recua"],
  [290, 1740, { id: "f5", expr: "sorri", piscar: 1, maoE: [-60, -190], maoD: [60, -190], fechaE: 0.6, fechaD: 0.6, incl: -6 }, "rindo"],
];
const PLANOS: Plano[] = [{
  de: -5, flash: false, fundo: "nenhum",
  cena: () => (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#f3e6c8" />
      {POSES.map(([x, y, p, nome]) => (
        <g key={nome}>
          <g transform={`translate(${x} ${y}) scale(1.15)`} filter="url(#t2)"><Tentador2 {...p} /></g>
          <text x={x} y={y + 50} textAnchor="middle" fontSize={34} fill="#3b2416" fontFamily="sans-serif">{nome}</text>
        </g>
      ))}
      <g transform="translate(900 1560) scale(0.9)" filter="url(#t2)"><Garra abre={0.6} braco={120} /></g>
    </g>
  ),
}];
const Comp: React.FC = () => <Montagem planos={PLANOS} semAudio />;
registerRoot(() => <Composition id="FichaTentador" component={Comp} durationInFrames={2} fps={30} width={1080} height={1920} />);
