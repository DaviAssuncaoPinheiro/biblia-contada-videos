// Folha de conferência do kit do ep. 34 (não vai para o vídeo).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Ov, Ps, V } from "./comum";
import { ANDRE34, Balcao34, Campo27, Carimbo34, Carro34, Casa34, Casarao34, Celeiro34, Ceu32, ChaoNuvem, CopoAgua34, Dinheiro34, DORCAS34, Esteira34, FAZENDEIRO34, GREGOS34, LAZARO34, Mala34, Nome34, Painel34, PAULO34, PEDRO34, PortaCeu, RaioX34, RICO34, Saco34, Tunica34, Tv34, VIUVAS34 } from "./kit34";
const E1 = [FAZENDEIRO34, DORCAS34, ...VIUVAS34, ANDRE34, PEDRO34, ...GREGOS34, PAULO34, RICO34, LAZARO34];
export const FolhaKit34: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ background: "#dfeef0" }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver /><Defs2 /></svg>
  {f === 0 ? <V><g filter="url(#t2)">{E1.map((m, i) => <Ps key={i} id={`m${i}`} a={1} x={90 + i * 145} y={350} s={0.82} {...m} />)}
      <g transform="translate(200 700)"><Mala34 s={0.8} /></g><g transform="translate(580 740)"><Mala34 s={0.8} aberta={1}><g transform="translate(-60 60)"><Casa34 s={0.7} /></g><g transform="translate(90 60)"><Tv34 s={0.6} /></g></Mala34></g><g transform="translate(950 700)"><Casa34 /></g><g transform="translate(1290 700)"><Carro34 /></g><g transform="translate(1600 700)"><Tv34 /></g><g transform="translate(1810 700)"><Dinheiro34 s={0.8} /></g>
      <g transform="translate(120 760)"><Tunica34 /></g><g transform="translate(440 920)"><Nome34 nome="LÁZARO" s={0.7} /></g><g transform="translate(760 920)"><Nome34 s={0.7} /></g><g transform="translate(980 1020)"><CopoAgua34 luz={1} /></g><g transform="translate(1180 1040)"><Saco34 /></g><g transform="translate(1460 850)"><Carimbo34 ok /></g><g transform="translate(1430 1010)"><Carimbo34 /></g><g transform="translate(1760 1060)"><Balcao34 s={0.5} /></g></g></V>
    : f === 1 ? <V><Ceu32 a={1} /><g transform="translate(1560 900)"><PortaCeu s={1.1} abre={1} a={1} /></g><ChaoNuvem y={860} a={1} /><g filter="url(#t2)"><g transform="translate(960 880)"><Esteira34 a={1} /><g transform="translate(100 0)"><RaioX34 parte="fundo" luz={-1} a={1} /><g transform="translate(-60 -10)"><Carro34 /></g><RaioX34 parte="frente" luz={-1} a={1} /></g></g><Painel34 x={420} y={200} s={0.8} /><Ov id="o1" a={1} x={360} y={1260} s={2.4} /></g></V>
    : f === 2 ? <V><Campo27 id="lg" /><g filter="url(#t2)"><g transform="translate(1250 940)"><Celeiro34 s={1.8} /></g><Ov id="o2" a={1} x={300} y={1240} s={2.4} /></g></V>
    : <V><Casarao34 id="cs" a={1} /><g filter="url(#t2)"><Ps id="lz" a={1} x={960} y={1260} s={2.2} {...LAZARO34} /><Ov id="o3" a={1} x={420} y={1240} s={2.4} /></g></V>}
</AbsoluteFill>; };
