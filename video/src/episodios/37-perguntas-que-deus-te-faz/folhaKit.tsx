// Folha de conferência do kit do ep. 37 (não vai para o vídeo).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Ov, Ps, V } from "./comum";
import { ADAO37, ADAOROUPA37, Betesda37, Brisa37, Cajado37, Cama37, Cobra37, Deserto37, ELIAS37, Folhas37, Fruto37, HOMEM37, Interroga37, Jardim37, JESUS2, MarAberto37, MOISES37, PedraAgua37, RAINHA37, Rolo37, Sarca37, Tronco37, Zimbro37 } from "./kit37";
export const FolhaKit37: React.FC = () => { const f = useCurrentFrame(), a = 1; return <AbsoluteFill style={{ background: "#dfeef0" }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver /><Defs2 /></svg>
  {f === 0 ? <V><Jardim37 a={a} /><g filter="url(#t2)"><Ps id="a1" a={a} x={420} y={1000} s={2} {...ADAO37} frente={<Folhas37 />} expr="espanto" /><Ps id="a2" a={a} x={800} y={1000} s={2} {...ADAOROUPA37} expr="sorri" /><g transform="translate(1450 1000)"><Tronco37 s={0.9} /></g><Fruto37 x={1100} y={900} mordido /><Ov id="o" a={a} x={1100} y={1050} s={1} /></g></V>
    : f === 1 ? <V><Deserto37 a={a} monte /><g filter="url(#t2)"><g transform="translate(300 1000)"><Sarca37 a={a} /></g><Ps id="m" a={a} x={800} y={1000} s={2} {...MOISES37} objD={<Cajado37 />} maoD={[96, -150]} /><g transform="translate(1300 1000)"><Cobra37 a={a} /></g><g transform="translate(1690 800)"><Cajado37 /></g></g></V>
    : f === 2 ? <V><MarAberto37 a={a} k={1} /><g filter="url(#t2)"><Ps id="m" a={a} x={960} y={1000} s={1.6} {...MOISES37} /></g></V>
    : f === 3 ? <V><MarAberto37 a={a} k={0} /></V>
    : f === 4 ? <V><Deserto37 a={a} /><g filter="url(#t2)"><g transform="translate(420 1000)"><PedraAgua37 a={a} k={1} /></g><g transform="translate(1200 960)"><Zimbro37 a={a} s={1.3} /></g><Ps id="e" a={a} x={1200} y={1060} s={1.4} {...ELIAS37} expr="triste" /><Ps id="r" a={a} x={1700} y={1060} s={1.6} {...RAINHA37} expr="firme" /><Brisa37 a={a} k={1} x={800} y={300} /></g></V>
    : f === 5 ? <V><Betesda37 a={a} mexe={1} /><g filter="url(#t2)"><g transform="translate(420 1010)"><Cama37 /></g><g transform="translate(1000 1040)"><Cama37 enrola={1} /></g><Ps id="h" a={a} x={250} y={1000} s={1.5} {...HOMEM37} expr="triste" /><Ps id="j" a={a} x={1650} y={1050} s={1.9} {...JESUS2} /><g transform="translate(1250 1000)"><Rolo37 /></g><g transform="translate(960 400)"><Interroga37 /></g></g></V> : null}
</AbsoluteFill>; };
