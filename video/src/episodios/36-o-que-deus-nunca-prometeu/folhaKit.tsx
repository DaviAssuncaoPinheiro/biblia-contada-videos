// Folha de conferência do kit do ep. 36 (não vai para o vídeo).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Ov, Ps, V } from "./comum";
import { Avestruz36, Beirada36, Campo27, Contrato36, DAVI31, DAVIREI36, JESUS2, JOPOBRE33, MarBravo36, MARUJO36, Navio36, Nazare36, Oleo36, OndaFrente36, Ovo36, PAULO34, POVO35, Rebanho33, SAMUEL31, Tabua36, TronoRei2 } from "./kit36";
const nav = (a: number, q: number, x: number, y: number, s: number) => <g transform={`translate(${x} ${y}) scale(${s})`}><Navio36 parte="fundo" a={a} quebra={q} /><Ps id={`n${q}`} a={a} x={150} y={-90} s={0.95} {...PAULO34} expr="calmo" /><Ps id={`m${q}`} a={a} x={390} y={-90} s={0.9} {...MARUJO36[0]} expr="espanto" /><Ov id={`v${q}`} a={a} x={-260} y={-80} s={0.95} expr="surpresa" /><Navio36 parte="frente" a={a} quebra={q} /></g>;
export const FolhaKit36: React.FC = () => { const f = useCurrentFrame(), a = 1; return <AbsoluteFill style={{ background: "#dfeef0" }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver /><Defs2 /></svg>
  {f === 0 ? <V><MarBravo36 a={a} /><g filter="url(#t2)">{nav(a, 0, 960, 800, 0.9)}</g><OndaFrente36 a={a} y={900} /></V>
    : f === 1 ? <V><MarBravo36 a={a} /><g filter="url(#t2)">{nav(a, 1, 960, 800, 0.9)}<g transform="translate(260 900)"><Tabua36 /></g></g><OndaFrente36 a={a} y={950} /></V>
    : f === 2 ? <V><Nazare36 a={a} /><g filter="url(#t2)"><Ps id="j" a={a} x={820} y={1240} s={2.1} {...JESUS2} /><Ov id="o" a={a} x={300} y={1240} s={2.1} /><Ps id="p" a={a} x={1500} y={520} s={0.6} {...POVO35[1]} /></g></V>
    : f === 3 ? <V><Beirada36 a={a} /><g filter="url(#t2)"><Ps id="j" a={a} x={1120} y={960} s={1.6} {...JESUS2} /><Ps id="p" a={a} x={700} y={980} s={1.6} {...POVO35[1]} expr="firme" /><Ov id="o" a={a} x={300} y={1240} s={2} /></g></V>
    : f === 4 ? <V><Campo27 id="c" /><g filter="url(#t2)"><g transform="translate(420 1000)"><Avestruz36 a={a} s={1.5} /></g><g transform="translate(1040 1000)"><Avestruz36 a={a} s={1.5} corre={1} ri /></g><g transform="translate(760 1010)"><Ovo36 /></g><Ps id="q" a={a} x={1600} y={1160} s={2} {...JOPOBRE33} /></g></V>
    : f === 5 ? <V><Campo27 id="c" /><Rebanho33 a={a} /><g filter="url(#t2)"><Ps id="d" a={a} x={820} y={1180} s={2.2} {...DAVI31} frente={<Oleo36 k={1} />} /><Ps id="s" a={a} x={1300} y={1180} s={2.2} {...SAMUEL31} /><g transform="translate(300 900)"><TronoRei2 parte="fundo" /></g><Ps id="r" a={a} x={300} y={1100} s={1.7} {...DAVIREI36} /></g></V>
    : f === 6 ? <V><g filter="url(#t2)"><g transform="translate(500 520)"><Contrato36 /></g><g transform="translate(1420 520)"><Contrato36 fura={1} /></g></g></V> : null}
</AbsoluteFill>; };
