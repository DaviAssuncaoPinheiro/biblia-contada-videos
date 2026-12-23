// Folha de conferência do kit do ep. 41 (não vai para o vídeo).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Ov, Ps, V } from "./comum";
import { AMIGOS41, Barro41, Casa41, Espada41, GUARDAS41, JESUS2, Maca41, MALCO41, MaoMarca41, MOCO41, Naim41, Oliveiras41, PARADO41, PEDRO34, Porrete41, Telhado41, TOME41, Trancada41, VIUVA41 } from "./kit41";
export const FolhaKit41: React.FC = () => { const f = useCurrentFrame(), a = 1; return <AbsoluteFill style={{ background: "#dfeef0" }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver /><Defs2 /></svg>
  {f === 0 ? <V><Casa41 a={a} buraco={1} /><g transform="translate(960 160)"><Barro41 a={a} /></g><g filter="url(#t2)"><g transform="translate(960 760)"><Maca41 id="a" cordas={760}><Ps id="pa" a={a} x={-110} y={150} s={1.35} {...PARADO41} expr="espanto" /></Maca41></g><Ps id="j" a={a} x={420} y={1080} s={2.1} {...JESUS2} expr="sorri" vira={0.4} /><Ov id="o" a={a} x={1500} y={1040} s={1.5} expr="surpresa" /></g></V>
    : f === 1 ? <V><Telhado41 a={a} buraco={1} /><g filter="url(#t2)">{AMIGOS41.map((p, i) => <Ps key={i} id={`m${i}`} a={a} x={[380, 700, 1420, 1720][i]} y={940} s={1.75} {...p} />)}</g></V>
    : f === 2 ? <V><Naim41 a={a} /><g filter="url(#t2)"><Ps id="v" a={a} x={420} y={1040} s={2} {...VIUVA41} expr="triste" /><g transform="translate(1000 960)"><Maca41 id="b" lenco /></g><g transform="translate(1560 960)"><Maca41 id="c" lenco><Ps id="mo" a={a} x={-110} y={150} s={1.35} {...MOCO41} expr="sorri" /></Maca41></g></g></V>
    : f === 3 ? <V><Oliveiras41 a={a} /><g filter="url(#t2)"><Ps id="ma" a={a} x={430} y={1040} s={2} {...MALCO41} expr="triste" maoE={[-78, -262]} /><Ps id="pe" a={a} x={820} y={1040} s={2} {...PEDRO34} expr="firme" maoD={[110, -190]} objD={<Espada41 rot={20} />} />{GUARDAS41.map((p, i) => <Ps key={i} id={`g${i}`} a={a} x={1160 + i * 270} y={1040} s={1.85} {...p} expr="firme" maoD={[96, -170]} objD={i === 1 ? <Espada41 /> : <Porrete41 />} />)}</g></V>
    : f === 4 ? <V><Trancada41 luz={0} /><g filter="url(#t2)"><Ps id="to" a={a} x={420} y={1040} s={2} {...TOME41} expr="firme" /><g transform="translate(1500 560)"><MaoMarca41 /></g></g></V> : null}
</AbsoluteFill>; };
