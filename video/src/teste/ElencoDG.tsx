// Folha de contato do elenco do ep. 3 (Davi e Golias): poses novas, figurinos, animais, objetos e closes de rosto.
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";
import { Pen, figura, Pose, Roupa, FigOpts } from "../engine/toon";
import { DAVI, DAVI_CAJADO, DAVI_ARMADURA, GOLIAS, ESCUDEIRO, SAUL, ELIABE, soldadoIsrael, filisteu } from "../episodios/03-davi-golias/personagens";
import { leao, urso, pedraLisa, queijo } from "../episodios/03-davi-golias/desenhos";

type Cel = [Roupa, Pose, FigOpts?, string?];
const LINHA_DAVI: Cel[] = [
  [DAVI, "pe", { expr: "smile" }, "pe"], [DAVI_CAJADO, "pe", {}, "cajado"], [DAVI, "corre", { k: 0.25, facing: 1 }, "corre .25"], [DAVI, "corre", { k: 0.75, facing: 1 }, "corre .75"],
  [DAVI, "funda", { k: 0.3, facing: 1 }, "funda .3"], [DAVI, "funda", { k: 0.8, facing: 1 }, "funda .8"], [DAVI, "arremessa", { k: 0, facing: 1 }, "arremessa 0"],
  [DAVI, "arremessa", { k: 0.9, facing: 1 }, "arremessa .9"], [DAVI, "pegaPedra", { facing: 1 }, "pegaPedra"], [DAVI, "aponta", { facing: 1, expr: "determinado", boca: 0.6 }, "aponta b.6"],
  [DAVI_ARMADURA, "cansado", { k: 0.3 }, "cansado"],
];
const LINHA_GOLIAS: Cel[] = [
  [GOLIAS, "pe", { boca: 0, expr: "carranca", facing: -1 }, "pe b0"], [GOLIAS, "pe", { boca: 1, expr: "carranca", facing: -1 }, "pe b1"], [GOLIAS, "ruge", { facing: -1, boca: 1 }, "ruge b1"],
  [GOLIAS, "ri", { facing: -1, k: 0.2 }, "ri"], [GOLIAS, "cai", { facing: -1, k: 0.6 }, "cai .6"], [GOLIAS, "anda", { facing: -1, k: 0.25, boca: 0.5, expr: "stern" }, "anda b.5"],
  [ESCUDEIRO, "pe", { facing: -1, expr: "stern" }, "escudeiro"], [SAUL, "pe", { expr: "nervous" }, "Saul"],
];
const LINHA_RESTO: Cel[] = [
  [ELIABE, "pe", { expr: "stern", facing: 1 }, "Eliabe"], [soldadoIsrael(0), "pe", { facing: 1 }, "Israel 0"], [soldadoIsrael(1), "anda", { facing: 1, k: 0.3 }, "Israel 1"],
  [filisteu(0), "pe", { facing: -1, expr: "grin" }, "filisteu 0"], [filisteu(1), "corre", { facing: -1, k: 0.4 }, "filisteu 1"],
];

export const ElencoDG: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext("2d")!;
    g.fillStyle = "#cfe0ee"; g.fillRect(0, 0, 1920, 1080);
    g.fillStyle = "#e9dcc0"; g.fillRect(0, 330, 1920, 345);
    const rotulo = (txt: string, x: number, y: number) => { g.setTransform(1, 0, 0, 1, 0, 0); g.font = "700 15px Montserrat, Arial, sans-serif"; g.fillStyle = "#241726"; g.textAlign = "center"; g.fillText(txt, x, y); };
    const cel = (c: Cel, x: number, y: number, s: number, i: number) => {
      g.setTransform(s, 0, 0, s, x, y);
      figura(new Pen(g), c[0], { pose: c[1], seed: 3 + i, ...(c[2] ?? {}) });
      if (c[3]) rotulo(c[3], x + 300 * s, y + 1000 * s - 2);
    };
    LINHA_DAVI.forEach((c, i) => cel(c, -20 + i * 172, 0, 0.34, i));
    LINHA_GOLIAS.forEach((c, i) => cel(c, 10 + i * 236, 330, 0.34, i));
    LINHA_RESTO.forEach((c, i) => cel(c, -20 + i * 150, 690, 0.38, i));
    const desenho = (fn: (p: Pen) => void, x: number, y: number, s: number, txt: string) => { g.setTransform(s, 0, 0, s, x, y); fn(new Pen(g)); rotulo(txt, x + 300 * s, y + 1000 * s - 2); };
    desenho((p) => leao(p, 0.25), 730, 690, 0.38, "leão");
    desenho((p) => urso(p, 0.25), 900, 690, 0.38, "urso");
    desenho((p) => pedraLisa(p), 1060, 690, 0.38, "pedra");
    desenho((p) => queijo(p), 1170, 690, 0.38, "pão e queijo");
    // closes de rosto
    const close = (o: Roupa, opts: FigOpts, x: number, y: number, w: number, h: number, s: number, cx: number, cy: number, txt: string) => {
      g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
      g.fillStyle = "#f4ead6"; g.fillRect(x, y, w, h);
      g.setTransform(s, 0, 0, s, x + w / 2 - cx * s, y + h / 2 - cy * s);
      figura(new Pen(g), o, opts);
      g.restore(); g.setTransform(1, 0, 0, 1, 0, 0); g.strokeStyle = "#241726"; g.lineWidth = 3; g.strokeRect(x, y, w, h);
      rotulo(txt, x + w / 2, y + h - 8);
    };
    close(GOLIAS, { pose: "pe", expr: "carranca", boca: 0.8, facing: -1, seed: 3 }, 1400, 690, 255, 385, 1.05, 290, 300, "Golias b.8");
    close(DAVI, { pose: "pe", expr: "determinado", facing: 1, seed: 3 }, 1662, 690, 255, 385, 1.25, 305, 380, "Davi");
  }, []);
  return <AbsoluteFill><canvas ref={ref} width={1920} height={1080} /></AbsoluteFill>;
};
