// Folha de conferência do kit do ep. 29 (não vai para o vídeo).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { JESUS2 } from "../../estilo/v2/pessoa2";
import { Ov, Ps, V } from "./comum";
import { Agua29, BIA, Celular29, ELISEU29, ESAU, JACO, Jordao29, Lanterna29, LAZARO29, Manchas, Moldura29, NAAMA, NAAMA_RIO, PortaVelha, RAFA, Terra29, TIO, Tumulo29 } from "./kit29";
export const FolhaKit29: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ background: "#dfeef0" }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver /><Defs2 /></svg>
  {f === 0 ? <V><g filter="url(#t2)">{[JACO, ESAU, NAAMA, NAAMA_RIO, ELISEU29, LAZARO29, RAFA, BIA, TIO].map((m, i) => <Ps key={i} id={`m${i}`} a={1} x={110 + i * 175} y={440} s={1.05} {...m} frente={i === 2 || i === 3 ? <Manchas /> : undefined} />)}<g transform="translate(200 1040)"><PortaVelha s={0.62} alvo={1} a={1} /></g><g transform="translate(520 1040)"><PortaVelha s={0.62} dentro macaneta /></g><g transform="translate(840 1040)"><PortaVelha s={0.62} dentro abre={1} macaneta /></g><g transform="translate(1760 480) scale(0.9)"><Lanterna29 a={1} s={1.4} /></g>{(["bloqueado", "digitando", "enviado", "resposta"] as const).map((e, i) => <g key={e} transform={`translate(${1090 + i * 215} 800)`}><Celular29 estado={e} s={0.62} a={0.2} /></g>)}</g></V>
    : <V><g transform="scale(0.5)"><Terra29 id="t" a={1} estrada /><g transform="translate(960 900)" filter="url(#t2)"><Tumulo29 rola={0.0} s={0.9} /></g></g><g transform="translate(960 0) scale(0.5)"><Terra29 id="u" a={1} /><g transform="translate(960 900)" filter="url(#t2)"><Tumulo29 rola={1} s={0.9} /></g></g><g transform="translate(0 540) scale(0.5)"><Jordao29 id="j" a={1} /><g filter="url(#t2)"><Ps id="n" a={1} x={960} y={1150} s={2} {...NAAMA_RIO} frente={<Manchas />} /></g><Agua29 a={1} aneis={[960]} /></g><g transform="translate(1450 810) scale(0.75)" filter="url(#t2)"><Moldura29 id="mo"><g transform="translate(-110 280) scale(0.66)"><PortaVelha a={1} /></g><Ps id="jj" a={1} x={190} y={360} s={1.45} {...JESUS2} esp maoD={[90, -210]} /></Moldura29></g><Ov id="o" a={1} x={1000} y={1060} s={0.8} /></V>}
</AbsoluteFill>; };
