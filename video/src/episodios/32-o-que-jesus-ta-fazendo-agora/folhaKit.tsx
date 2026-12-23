// Folha de conferência do kit do ep. 32 (não vai para o vídeo).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Ov, Ps, V } from "./comum";
import { Bancada32, BarcoG32, Capas32, Ceu32, CeuAberto32, Coracao32, DISC32, ESTEVAO32, IDOSA32, JESUS2, Mar32, MarFrente32, Martelo32, Mundo32, PEDRO32, PlacaNome32, Quarto32, RAIVA32, SAULO32, Serrote32, Travesseiro32, Trono32 } from "./kit32";
const E1 = [PEDRO32, ...DISC32, ESTEVAO32, SAULO32, ...RAIVA32, IDOSA32];
export const FolhaKit32: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ background: "#dfeef0" }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver /><Defs2 /></svg>
  {f === 0 ? <V><g filter="url(#t2)">{E1.map((m, i) => <Ps key={i} id={`m${i}`} a={1} x={80 + i * 158} y={350} s={0.85} {...m} />)}
      <g transform="translate(330 560)"><Bancada32 s={0.6} /></g><g transform="translate(200 520)"><Serrote32 s={0.6} /></g><g transform="translate(520 560)"><Martelo32 s={0.7} /></g><g transform="translate(860 560)"><Coracao32 /></g><g transform="translate(1160 580)"><Mundo32 s={0.8} /></g><g transform="translate(1600 560)"><PlacaNome32 /></g>
      <g transform="translate(200 980)"><Capas32 /></g><g transform="translate(480 960)"><Travesseiro32 /></g><g transform="translate(820 1040)"><Trono32 parte="fundo" s={0.45} /><Trono32 parte="frente" s={0.45} /></g><g transform="translate(1450 880)"><CeuAberto32 id="ca" s={0.5} /></g></g></V>
    : f === 1 ? <V><Mar32 a={1.3} /><g filter="url(#t2)"><g transform="translate(960 800)"><BarcoG32 parte="fundo" vento={1} /><Ps id="b1" a={1} x={-380} y={150} s={1.2} {...PEDRO32} expr="espanto" /><BarcoG32 parte="frente" /></g></g><MarFrente32 a={1.3} /></V>
    : f === 2 ? <V><Quarto32 a={1} /><g filter="url(#t2)"><Ov id="o" a={1} x={300} y={1180} s={2.2} /></g></V>
    : <V><Ceu32 a={1} /><g filter="url(#t2)"><g transform="translate(1160 960)"><Trono32 parte="fundo" /><Ps id="jt" a={1} x={0} y={40} s={1.5} {...JESUS2} /><Trono32 parte="frente" /></g><Ov id="o2" a={1} x={400} y={1130} s={2.2} /></g></V>}
</AbsoluteFill>; };
