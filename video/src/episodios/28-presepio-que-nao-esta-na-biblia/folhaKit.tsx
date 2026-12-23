// Folha de conferência do kit do ep. 28 (não vai para o vídeo).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Ov, Ps, V } from "./comum";
import { ArvoreNatal, Bebe28, Boi28, Burrinho28, Camelo28, CampoBelem28, CasaBelem28, Estrela28, JOSE28, MAGOS, Manjedoura28, MARIA2, Menino28, PASTORES28, Presente28, Presepio28, SalaVo28, Vo } from "./kit28";
export const FolhaKit28: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ background: "#dfeef0" }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver /><Defs2 /></svg>
  {f === 0 ? <V><g filter="url(#t2)">{MAGOS.map((m, i) => <Ps key={i} id={`m${i}`} a={1} x={120 + i * 180} y={440} s={1.05} {...m} />)}{PASTORES28.map((m, i) => <Ps key={i} id={`p${i}`} a={1} x={1040 + i * 170} y={440} s={i === 2 ? 0.75 : 1.05} {...m} />)}<Ps id="ma" a={1} x={1560} y={440} s={1.05} {...MARIA2} /><Ps id="jo" a={1} x={1760} y={440} s={1.05} {...JOSE28} />
    <g transform="translate(250 1000)"><Burrinho28 a={1} /></g><g transform="translate(700 1000)"><Boi28 a={1} /></g><g transform="translate(1180 1040)"><Camelo28 a={1} /></g><g transform="translate(1660 1000) scale(0.8)"><Manjedoura28 /><g transform="translate(0 -318)"><Bebe28 a={1} /></g></g><Menino28 id="mn" a={1} x={1440} y={720} s={1.1} /><g transform="translate(900 640) scale(0.6)"><Estrela28 rabo /></g>{([0, 1, 2] as const).map((t) => <g key={t} transform={`translate(${520 + t * 130} 660) scale(0.8)`}><Presente28 tipo={t} a={1} /></g>)}<g transform="translate(130 700) scale(0.5)"><ArvoreNatal a={1} /></g></g></V>
    : <V><g transform="scale(0.5)"><SalaVo28 a={1} id="s" /><g transform="translate(780 736)" filter="url(#t2)"><Presepio28 id="pp" a={1} s={0.95} /></g><Vo id="v" a={1} x={1500} y={1260} s={2} /></g><g transform="translate(960 0) scale(0.5)"><CasaBelem28 id="c" bichos /></g><g transform="translate(0 540) scale(0.5)"><CampoBelem28 id="k" a={1} luz={0.6} /></g><g transform="translate(1440 1000)" filter="url(#t2)"><Presepio28 id="p2" a={1} s={0.78} tira={["reis", "estabulo"]} vazio={1} /></g><Ov id="o" a={1} x={1000} y={1060} s={0.8} /></V>}
</AbsoluteFill>; };
