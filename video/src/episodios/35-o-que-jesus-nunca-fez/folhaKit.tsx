// Folha de conferência do kit do ep. 35 (não vai para o vídeo).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Ov, Ps, V } from "./comum";
import { BalcaoGuiche35, Bandagem35, BARTIMEU35, Cuia35, CURADO35, Figueira35, Fogueira35, Fora35, Galo35, Guiche35, Jerico35, JESUS2, LEPROSO35, Manto35, MOCA35, Palmeira35, Pao35, Patio35, PEDRO34, POVO35, Praia27, Rasga35, Senha35, ZAQUEU35 } from "./kit35";
const E1 = [BARTIMEU35, LEPROSO35, CURADO35, ZAQUEU35, ...POVO35, MOCA35, PEDRO34];
export const FolhaKit35: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ background: "#dfeef0" }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver /><Defs2 /></svg>
  {f === 0 ? <V><g filter="url(#t2)">{E1.map((m, i) => <Ps key={i} id={`m${i}`} a={1} x={90 + i * 156} y={350} s={0.82} {...m} />)}<g transform="translate(246 350) scale(0.82)"><Bandagem35 /></g>
      <g transform="translate(330 560)"><Rasga35 id="r1" s={0.7} /></g><g transform="translate(980 560)"><Rasga35 id="r2" s={0.7} rasga={1} /></g><g transform="translate(1480 420)"><Senha35 /></g><g transform="translate(1760 700)"><Galo35 canta={1} /></g><g transform="translate(200 1000)"><Manto35 /></g><g transform="translate(560 940)"><Manto35 voa={1} a={1} /></g><g transform="translate(850 1000)"><Cuia35 /></g><g transform="translate(1180 1020)"><Fogueira35 a={1} /></g><g transform="translate(1500 1020)"><Pao35 /></g><g transform="translate(1740 1040)"><Galo35 /></g></g></V>
    : f === 1 ? <V><Jerico35 a={1} /><g filter="url(#t2)"><g transform="translate(200 800)"><Palmeira35 a={1} s={1.3} /></g><Ps id="b" a={1} x={620} y={1180} s={2.1} {...BARTIMEU35} expr="olhos-fechados" /><Ov id="o1" a={1} x={300} y={1240} s={2.2} /></g></V>
    : f === 2 ? <V><Jerico35 a={1} px={420} /><g filter="url(#t2)"><g transform="translate(1000 1040)"><Figueira35 parte="tras" a={1} /><Ps id="z" a={1} x={190} y={-440} s={0.95} {...ZAQUEU35} expr="espanto" /><Figueira35 parte="frente" a={1} /></g><Ps id="j" a={1} x={1640} y={1240} s={2} {...JESUS2} /><Ov id="o2" a={1} x={300} y={1240} s={2.2} /></g></V>
    : f === 3 ? <V><Patio35 /><g filter="url(#t2)"><g transform="translate(1500 486)"><Galo35 canta={1} s={1.3} /></g><Ps id="p" a={1} x={860} y={1260} s={2.3} {...PEDRO34} expr="triste" /><Ov id="o3" a={1} x={360} y={1240} s={2.2} /></g></V>
    : f === 4 ? <V><Fora35 a={1} /><g filter="url(#t2)"><Ps id="l" a={1} x={860} y={1240} s={2.3} {...LEPROSO35} expr="triste" /><g transform="translate(860 1240) scale(2.3)"><Bandagem35 /></g><Ov id="o4" a={1} x={360} y={1240} s={2.2} /></g></V>
    : <V><Guiche35 fecha={1} /><BalcaoGuiche35 /><g filter="url(#t2)"><g transform="translate(960 480)"><Rasga35 id="r3" /></g><Ov id="o5" a={1} x={360} y={1240} s={2.2} /></g></V>}
</AbsoluteFill>; };
