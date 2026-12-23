// Folha de conferência do kit do ep. 38 (não vai para o vídeo).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Ov, Ps, V } from "./comum";
import { Ajoelha38, BracoPedra38, CasaSimao38, Copo38, DOENTE38, Escrita38, Frasco38, Gota38, HOMENS38, JESUS2, JesusSenta38, MesaBaixa38, Pedra38, PEDRAS38, PERFUME38, Poco38, Pote38, Praca38, Rua38, Samaria38, SAMARITANA38, SIMAO38 } from "./kit38";
export const FolhaKit38: React.FC = () => { const f = useCurrentFrame(), a = 1; return <AbsoluteFill style={{ background: "#dfeef0" }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver /><Defs2 /></svg>
  {f === 0 ? <V><CasaSimao38 a={a} /><g filter="url(#t2)"><Ps id="s" a={a} x={420} y={960} s={2} {...SIMAO38} expr="firme" /><g transform="translate(700 1000)"><MesaBaixa38 s={0.8} /></g><g transform="translate(1300 1000) scale(2)"><JesusSenta38 id="j" a={a} expr="sorri" /></g><g transform="translate(1680 1040) scale(1.8)"><Ajoelha38 id="p" {...PERFUME38} expr="chora" vira={-0.4} /></g><g transform="translate(1500 700)"><Frasco38 /></g><g transform="translate(1600 700)"><Gota38 s={2} /></g></g></V>
    : f === 1 ? <V><Rua38 a={a} /><g filter="url(#t2)"><Ps id="d" a={a} x={500} y={1000} s={2} {...DOENTE38} expr="triste" /><g transform="translate(1000 1000) scale(2)"><Ajoelha38 id="d2" {...DOENTE38} expr="triste" maoD={[96, -190]} /></g><Ov id="o" a={a} x={1500} y={1000} s={1.6} /></g></V>
    : f === 2 ? <V><Samaria38 a={a} /><g filter="url(#t2)"><g transform="translate(900 1000)"><Poco38 s={1.5} a={a} /></g><Ps id="s" a={a} x={420} y={1000} s={2} {...SAMARITANA38} expr="espanto" /><g transform="translate(180 1000)"><Pote38 /></g><g transform="translate(1250 1000)"><Copo38 s={1.4} /></g><g transform="translate(1560 1000) scale(2)"><JesusSenta38 id="j" a={a} expr="fala" banco={false} /></g></g></V>
    : f === 3 ? <V><Praca38 a={a} /><g filter="url(#t2)">{HOMENS38.map((p, i) => <Ps key={i} id={`h${i}`} a={a} x={200 + i * 240} y={900} s={1.6} {...p} expr="firme" />)}<g transform="translate(1560 940) scale(1.8)"><Ajoelha38 id="j2" {...JESUS2} expr="calmo" /></g><g transform="translate(700 1010)"><Escrita38 /></g></g></V>
    : f === 4 ? <V><Praca38 a={a} /><g filter="url(#t2)"><g transform="translate(960 1000) scale(2.4)"><Ajoelha38 id="m" {...PEDRAS38} expr="chora" maoE={[-20, -200]} maoD={[20, -200]} /></g><g transform="translate(300 400)"><BracoPedra38 rot={20} /></g><g transform="translate(1600 400)"><BracoPedra38 rot={-20} manga="#c98468" vazia /></g><g transform="translate(1300 900)"><Pedra38 /></g></g></V> : null}
</AbsoluteFill>; };
