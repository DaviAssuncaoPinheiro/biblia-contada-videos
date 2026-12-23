// Folha de conferência do kit do ep. 27 (não vai para o vídeo).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { V, Ov } from "./comum";
import { Alianca, Beto, Caixinha, Carla, Cartao27, ChaoNuvem, CidadeLuz, Convite, Igrejinha, JOAO, Lia, Nair, PortaCeu, Praia27, Ze } from "./kit27";
import { Ps } from "./comum";
export const FolhaKit27: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ background: "#dfeef0" }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver /><Defs2 /></svg>
  {f === 0 ? <V><g filter="url(#t2)"><g transform="translate(300 1040)"><PortaCeu s={0.9} abre={0.8} /></g><Ze id="a" a={1} x={700} y={520} s={1.2} expr="sorri" /><Nair id="b" a={1} x={880} y={520} s={1.2} expr="sorri" /><Beto id="c" a={1} x={1080} y={520} s={1.2} /><Carla id="d" a={1} x={1270} y={520} s={1.2} expr="espanto" /><Lia id="e" a={1} x={1460} y={520} s={1.2} expr="triste" /><Ps id="f" a={1} x={1680} y={520} s={1.2} {...JOAO} />
    <g transform="translate(760 700)"><Alianca /></g><g transform="translate(980 780)"><Caixinha /></g><g transform="translate(1240 780)"><Caixinha abre={1} luz={1} /></g><g transform="translate(1500 720) scale(0.5)"><Convite /></g><g transform="translate(1720 720) scale(0.5)"><Convite abre={1} /></g>{([0, 1, 2, 3] as const).map((n) => <g key={n} transform={`translate(${780 + n * 190} 950) scale(0.55)`}><Cartao27 n={n} riscado={n === 3 ? 1 : 0} capa={n === 2} /></g>)}<Ov id="o" a={1} x={1700} y={1060} s={1} /></g></V>
    : <V><g transform="scale(0.5)"><Praia27 id="x" a={1} /></g><g transform="translate(960 0) scale(0.5)"><Praia27 id="y" a={1} recua={1} /></g><g filter="url(#t2)"><g transform="translate(480 1000)"><CidadeLuz s={0.6} /></g><g transform="translate(1350 1040)"><Igrejinha s={0.55} abre={1} /></g></g><g transform="translate(1000 700) scale(0.5)"><ChaoNuvem y={500} /></g></V>}
</AbsoluteFill>; };
