// Folha de conferência do kit do ep. 31 (não vai para o vídeo).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Ov, Ps, V } from "./comum";
import { Biblioteca31, Cruz31, DAVI31, EVODIA31, HAMA31, IRMAOS31, JESSE31, JOAO31, LADRAO31, Lista31, Livro31, LivroFechado31, MARDO31, MARDO31_REI, Pena31, REI31, SAMUEL31, SINTIQUE31, TxtPag } from "./kit31";
const E1 = [DAVI31, JESSE31, SAMUEL31, MARDO31, MARDO31_REI, REI31, HAMA31, LADRAO31, JOAO31, EVODIA31, SINTIQUE31];
export const FolhaKit31: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ background: "#dfeef0" }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver /><Defs2 /></svg>
  {f === 0 ? <V><g filter="url(#t2)">{E1.map((m, i) => <Ps key={i} id={`m${i}`} a={1} x={90 + i * 172} y={360} s={0.9} {...m} />)}{IRMAOS31.map((m, i) => <Ps key={i} id={`i${i}`} a={1} x={90 + i * 130} y={680} s={0.7} {...m} />)}
      {(["dias", "bem", "fez", "vida"] as const).map((q, i) => <g key={q} transform={`translate(${1100 + i * 220} 560)`}><LivroFechado31 qual={q} s={0.5} n={String(i + 1)} titulo={[["SEUS DIAS"], ["NINGUÉM", "AGRADECEU"], ["O QUE", "VOCÊ FEZ"], ["DA VIDA"]][i]} /></g>)}
      <g transform="translate(120 760)"><Lista31 h={420} s={0.6} risca={0.8} /></g><g transform="translate(380 1040)"><Cruz31 s={0.6} /></g><g transform="translate(560 1000)"><Pena31 /></g>
      <g transform="translate(1000 880)"><Livro31 qual="fez" s={0.5} linhas={7} /></g><g transform="translate(1600 880)"><Livro31 qual="dias" s={0.5} vira={0.3} esq={<TxtPag linhas={[["SEUS", 110], ["*DIAS*", 130]]} />} /></g></g></V>
    : <V><Biblioteca31 a={1} /><g filter="url(#t2)"><g transform="translate(960 560)"><Livro31 qual="vida" a={1} esq={<TxtPag linhas={[["LIVRO", 120], ["DA *VIDA*", 100]]} />} linhas={0} dir={<TxtPag linhas={[["ANA", 90], ["PEDRO", 90], ["*VOCÊ?*", 110]]} />} /></g><Ov id="o" a={1} x={330} y={1180} s={2.4} /></g></V>}
</AbsoluteFill>; };
