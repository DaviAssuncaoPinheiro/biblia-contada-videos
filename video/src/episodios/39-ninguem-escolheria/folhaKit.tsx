// Folha de conferência do kit do ep. 39 (não vai para o vídeo).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Ov, Ps, V } from "./comum";
import { BARNABE39, Carta39, Chifre39, DAVI31, Elmo39, ESPIAO39, Estrada39, IRMAOS39, JESSE39, Jerico39, Linho39, Livro39, MARCOS39, MATEUS39, MesaImposto39, Muro39, PAULO34, Pena39, Quintal39, RAABE39, SAMUEL39, SOLDADO39, Trouxa39 } from "./kit39";
export const FolhaKit39: React.FC = () => { const f = useCurrentFrame(), a = 1; return <AbsoluteFill style={{ background: "#dfeef0" }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver /><Defs2 /></svg>
  {f === 0 ? <V><Quintal39 a={a} /><g filter="url(#t2)">{IRMAOS39.map((p, i) => <Ps key={i} id={`i${i}`} a={a} x={560 + i * 190} y={930} s={i ? 1.3 : 1.7} {...p} />)}<Ps id="s" a={a} x={170} y={1040} s={2} {...SAMUEL39} maoD={[96, -200]} objD={<Chifre39 cai={0.6} />} /><Ps id="j" a={a} x={1720} y={1040} s={1.8} {...JESSE39} expr="espanto" /><Ps id="d" a={a} x={1330} y={1060} s={1.4} {...DAVI31} expr="sorri" /></g></V>
    : f === 1 ? <V><Jerico39 a={a} /><g filter="url(#t2)"><g transform="translate(960 960)"><Muro39 id="a" a={a} cordao dentro={<Ps id="r" a={a} x={0} y={330} s={1.35} {...RAABE39} expr="sorri" />} /></g><Ps id="e0" a={a} x={260} y={1040} s={1.8} {...ESPIAO39[0]} /><Ps id="so" a={a} x={1680} y={1040} s={1.8} {...SOLDADO39} frente={<Elmo39 />} expr="firme" /></g></V>
    : f === 2 ? <V><Jerico39 a={a} /><g filter="url(#t2)"><g transform="translate(960 960)"><Muro39 id="b" a={a} cordao caido={1} /></g><g transform="translate(330 1040)"><Linho39 /></g><Ps id="r2" a={a} x={1650} y={1040} s={2} {...RAABE39} expr="fala" /></g></V>
    : f === 3 ? <V><Estrada39 a={a} /><g filter="url(#t2)"><Ps id="p" a={a} x={300} y={1000} s={1.8} {...PAULO34} expr="firme" /><Ps id="b" a={a} x={700} y={1000} s={1.8} {...BARNABE39} expr="sorri" /><Ps id="m" a={a} x={1250} y={1000} s={1.8} {...MARCOS39} maoE={[-60, -190]} objE={<Trouxa39 s={0.7} />} /><Ov id="o" a={a} x={1650} y={1000} s={1.4} /></g></V>
    : f === 4 ? <V><rect width={1920} height={1080} fill="#fbe6b8" /><g filter="url(#t2)"><Ps id="mt" a={a} x={560} y={1000} s={2} {...MATEUS39} expr="espanto" /><g transform="translate(560 760)"><MesaImposto39 /></g><g transform="translate(1180 300)"><Livro39 nome="MATEUS" /></g><g transform="translate(1530 300)"><Livro39 nome="MARCOS" cor="#c98a2f" rot={5} /></g><g transform="translate(1720 460)"><Pena39 /></g><g transform="translate(1420 800)"><Carta39 linhas={["TRAZ O", "MARCOS"]} tam={130} /></g></g></V> : null}
</AbsoluteFill>; };
