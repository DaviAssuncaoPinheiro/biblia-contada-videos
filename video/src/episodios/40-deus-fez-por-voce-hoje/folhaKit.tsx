// Folha de conferência do kit do ep. 40 (não vai para o vídeo).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Ov, Ps, V } from "./comum";
import { Acampamento40, ADAO40, BARRO40, Bebe40, Bia, Cama40, Cesto40, DAVI31, DESERTO40, Eden40, Elmo39, MAE40, MapaMonte40, MENSAGEIRO40, Monte40, Notas40, Pedrao40, PotePodre40, Sala33, SAUL40, SOLDADO39, Sopro40 } from "./kit40";
export const FolhaKit40: React.FC = () => { const f = useCurrentFrame(), a = 1; return <AbsoluteFill style={{ background: "#dfeef0" }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver /><Defs2 /></svg>
  {f === 0 ? <V><Eden40 a={a} /><g filter="url(#t2)"><Ps id="b" a={a} x={760} y={1020} s={2.1} {...BARRO40} expr="olhos-fechados" /><g transform="translate(700 470)"><Sopro40 a={a} k={1} /></g><Ps id="ad" a={a} x={1300} y={1020} s={2.1} {...ADAO40} expr="espanto" /></g></V>
    : f === 1 ? <V><Acampamento40 a={a} /><g filter="url(#t2)">{DESERTO40.map((p, i) => <Ps key={i} id={`d${i}`} a={a} x={300 + i * 330} y={1020} s={1.7} {...p} />)}<g transform="translate(1560 1030)"><Cesto40 /></g><g transform="translate(1790 1030)"><PotePodre40 a={a} /></g></g></V>
    : f === 2 ? <V><Monte40 a={a} /><g filter="url(#t2)"><Ps id="dv" a={a} x={300} y={1020} s={1.7} {...DAVI31} expr="espanto" /><Ps id="sa" a={a} x={1450} y={1020} s={1.9} {...SAUL40} expr="firme" /><Ps id="so" a={a} x={1750} y={1020} s={1.7} {...SOLDADO39} frente={<Elmo39 />} expr="firme" /><Ps id="me" a={a} x={900} y={1020} s={1.7} {...MENSAGEIRO40} expr="fala" /></g></V>
    : f === 3 ? <V><MapaMonte40 /><g filter="url(#t2)"><g transform="translate(520 1000)"><Ps id="ma" a={a} x={0} y={0} s={2.2} {...MAE40} expr="sorri" maoE={[-60, -170]} maoD={[60, -170]} /><g transform="translate(10 -390)"><Bebe40 /></g></g><g transform="translate(1500 900)"><Notas40 a={a} /></g><g transform="translate(1100 950)"><Bebe40 chora /></g></g></V>
    : f === 4 ? <V><Sala33 janela={300} /><g filter="url(#t2)"><g transform="translate(1000 700)"><Cama40 parte="fundo" /><Ps id="bi" a={a} x={0} y={430} s={2.2} expr="olhos-fechados" /><Bia id="bi2" a={a} x={0} y={440} s={2.3} expr="sorri" /><Cama40 parte="frente" /></g><g transform="translate(1660 250)"><Pedrao40 s={0.5} /></g><Ov id="o" a={a} x={300} y={1020} s={1.6} /></g></V> : null}
</AbsoluteFill>; };
