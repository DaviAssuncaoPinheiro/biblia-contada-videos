import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";
import { Pen, figura, boi, idolo, Pose } from "../engine/toon";
import { ELIAS, baal, povo, ACABE } from "../episodios/01-elias-carmelo/personagens";
const L: [any, Pose, any][] = [
  [ELIAS, "pe", "neutral"], [ELIAS, "cajadoAlto", "stern"], [ELIAS, "zomba", "smile"], [ELIAS, "ora", "neutral"], [ELIAS, "aponta", "stern"],
  [baal(0), "grita", "laugh"], [baal(1), "pula", "shock"], [baal(2), "pe", "nervous"], [povo(0), "pe", "neutral"], [povo(1), "derrama", "neutral"],
  [povo(2), "olhaCima", "shock"], [povo(3), "prostrado", "neutral"], [ACABE, "pe", "stern"], [povo(5), "jarro", "neutral"], [ELIAS, "cava", "neutral"],
];
export const Elenco: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext("2d")!; g.fillStyle = "#cfe0ee"; g.fillRect(0, 0, 1920, 1080);
    L.forEach(([o, pose, expr], i) => {
      g.setTransform(0.48, 0, 0, 0.48, (i % 8) * 240, Math.floor(i / 8) * 500);
      figura(new Pen(g), o, { pose, expr, seed: i + 1, facing: i % 3 === 0 ? 0 : 1, k: 0.6 });
    });
    g.setTransform(0.48, 0, 0, 0.48, 7 * 240, 500); boi(new Pen(g));
    g.setTransform(0.3, 0, 0, 0.3, 7 * 240, 40); idolo(new Pen(g));
  }, []);
  return <AbsoluteFill><canvas ref={ref} width={1920} height={1080} /></AbsoluteFill>;
};
