// Capas do ep. 38: a mulher ajoelhada, Jesus de braços abertos na frente das pedras, a ovelhinha junto.
import React from "react";
import { CapaBase } from "../../estilo/v2/capaBase";
import { PELE } from "../../estilo/v2/pessoa2";
import { Ov, Ps } from "./comum";
import { Ajoelha38, BracoPedra38, HOMENS38, JESUS2, Pedra38, PEDRAS38, Placa } from "./kit38";
export const Capa38: React.FC<{ vertical?: boolean }> = ({ vertical: v }) => { const x = v ? 540 : 960, y = v ? 1660 : 1200, k = v ? 0.95 : 1; return <CapaBase vertical={v} chao="#ecd3a0">
  <g filter="url(#t2)">{v ? [0, 3].map((h, i) => <Ps key={h} id={`ch${h}`} a={0} x={i ? 950 : 130} y={1600} s={1.9} {...HOMENS38[h]} expr="firme" vira={i ? -0.35 : 0.35} {...(i ? { maoE: [-50, -100], maoD: [64, -340], objD: <g transform="translate(0 -26)"><Pedra38 s={0.7} /></g> } : { maoD: [50, -100], maoE: [-64, -340], objE: <g transform="translate(0 -26)"><Pedra38 s={0.7} /></g> })} />)
      : <g><g transform="translate(200 420)"><BracoPedra38 s={1.25} rot={10} /></g><g transform="translate(1720 400)"><BracoPedra38 s={1.25} rot={-10} manga="#c98468" pele={PELE.escura} /></g></g>}
    <Ps id="cj" a={0} k={2} x={x - 60 * k} y={y - 20} s={2.55 * k} {...JESUS2} expr="firme" maoE={[-132, -190]} maoD={[132, -190]} />
    <g transform={`translate(${x + 210 * k} ${y + 130}) scale(${2.15 * k})`}><Ajoelha38 id="cm" {...PEDRAS38} expr="triste" vira={-0.3} /></g><Ov id="co" a={0} k={1} x={x - 330 * k} y={y + 110} s={1.75 * k} expr="firme" vira={-0.2} maoE={[-100, -170]} maoD={[60, -110]} /></g>
  {v ? <Placa x={540} y={500} w={1010} rot={-1.6} linhas={[["TODO MUNDO JULGOU", 108], ["*JESUS NÃO*", 196]]} /> : <Placa x={960} y={118} w={1700} rot={-1.2} linhas={[["TODO MUNDO JULGOU. *JESUS NÃO*", 116]]} />}</CapaBase>; };
