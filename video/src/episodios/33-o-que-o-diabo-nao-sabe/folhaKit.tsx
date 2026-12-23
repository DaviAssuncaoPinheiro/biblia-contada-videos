// Folha de conferência do kit do ep. 33 (não vai para o vídeo).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Ov, Ps, V } from "./comum";
import { ANJO33, Babilonia33, Cadeado33, Campo27, DANIEL33, Feixe33, Ficha33, GIDEAO33, Jarro33, JO33, JOPOBRE33, Lagar33, MAGOS33, Pensa33, Rebanho33, REI33, Sala33, SALOMAO33, Trombeta33, VIZ33 } from "./kit33";
const E1 = [SALOMAO33, REI33, ...MAGOS33, DANIEL33, JO33, JOPOBRE33, GIDEAO33, ANJO33, ...VIZ33];
export const FolhaKit33: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ background: "#dfeef0" }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver /><Defs2 /></svg>
  {f === 0 ? <V><g filter="url(#t2)">{E1.map((m, i) => <Ps key={i} id={`m${i}`} a={1} x={90 + i * 134} y={360} s={0.85} {...m} />)}
      <g transform="translate(260 780)"><Ficha33 s={0.62} v={["?", "MEDO", "?", "?"]} /></g><g transform="translate(720 620)"><Pensa33 id="pa" s={0.7} ><circle r={80} fill="#e2705a" /></Pensa33></g><g transform="translate(1220 620)"><Pensa33 id="pb" s={0.7} tranca={1} /></g>
      <g transform="translate(560 1040)"><Jarro33 a={1} /></g><g transform="translate(860 1040)"><Jarro33 a={1} quebra={0.6} /></g><g transform="translate(1160 1000)"><Trombeta33 /></g><g transform="translate(1540 1040)"><Feixe33 /></g><g transform="translate(1740 640)"><Cadeado33 aberto={1} /></g></g></V>
    : f === 1 ? <V><Babilonia33 id="bab" a={1} /><g filter="url(#t2)"><Ps id="r" a={1} x={1450} y={1250} s={2.6} {...REI33} expr="firme" /><Ov id="o1" a={1} x={420} y={1240} s={2.4} /></g></V>
    : f === 2 ? <V><Campo27 id="lg" /><g filter="url(#t2)"><g transform="translate(1000 820)"><Lagar33 parte="fundo" /><Ps id="g" a={1} x={0} y={250} s={2.0} {...GIDEAO33} expr="espanto" /><Lagar33 parte="frente" /></g><Ov id="o2" a={1} x={300} y={1240} s={2.4} /></g></V>
    : f === 3 ? <V><Campo27 id="rb" /><g filter="url(#t2)"><Rebanho33 a={1} s={1.3} n={9} /></g></V>
    : <V><Sala33 /><g filter="url(#t2)"><Ov id="o4" a={1} x={500} y={1240} s={2.4} /></g></V>}
</AbsoluteFill>; };
