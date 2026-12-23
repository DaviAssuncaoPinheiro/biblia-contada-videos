// Capas do ep. 37: Adão e a ovelhinha escondidos atrás da árvore, com um "?" enorme.
import React from "react";
import { CapaBase } from "../../estilo/v2/capaBase";
import { Ov, Ps } from "./comum";
import { ADAO37, Folhas37, Fruto37, Interroga37, J27, Placa } from "./kit37";
export const Capa37: React.FC<{ vertical?: boolean }> = ({ vertical: v }) => { const x = v ? 540 : 960, y = v ? 1500 : 1230, k = v ? 0.8 : 1, cy = v ? 720 : 330, cs = v ? 1.12 : 1.75; return <CapaBase vertical={v} chao="#a3cc80">
  <g filter="url(#t2)"><g transform={`translate(${x} ${cy}) scale(${cs} ${v ? 1.25 : 1.2})`}><path d="M-430 130 Q-540 -30 -360 -90 Q-310 -250 -110 -200 Q30 -290 170 -190 Q370 -230 410 -80 Q550 0 420 130 Q280 210 140 150 Q0 230 -150 160 Q-300 220 -430 130 Z" fill="#7fb35f" {...J27} strokeWidth={6} />{[[-330, 40], [-210, -110], [250, -110], [340, 50], [-120, 110], [130, 100]].map(([a, b], i) => <Fruto37 key={i} x={a} y={b} s={0.62} />)}</g>
    <Ps id="cp" a={0} k={2} x={x + 285 * k} y={y + 200} s={2.95 * k} rot={6} {...ADAO37} frente={<Folhas37 />} expr="espanto" vira={-0.4} olho={[-8, -14]} maoE={[-62, -200]} maoD={[56, -120]} /><Ov id="co" a={0} k={1} x={x - 330 * k} y={y + 60} s={2.7 * k} rot={-6} expr="surpresa" vira={0.35} olho={[12, -12]} maoE={[-60, -110]} maoD={[82, -190]} />
    <g transform={`translate(${x} ${y})`}><path d={`M${-200 * k} 620 Q${-130 * k} -40 ${-136 * k} -260 Q${-140 * k} -600 ${-160 * k} ${cy - y + 90} Q0 ${cy - y + 40} ${160 * k} ${cy - y + 90} Q${140 * k} -600 ${144 * k} -260 Q${136 * k} -40 ${210 * k} 620 Z`} fill="#a87048" {...J27} strokeWidth={9} /><g transform={`translate(0 ${-430 * k})`}><Interroga37 s={1.05 * k} /></g></g></g>
  {v ? <Placa x={540} y={500} w={1010} rot={-1.6} linhas={[["4 PERGUNTAS QUE", 112], ["*DEUS TE FAZ*", 176]]} /> : <Placa x={960} y={130} w={1640} rot={-1.2} linhas={[["4 PERGUNTAS QUE *DEUS TE FAZ*", 122]]} />}</CapaBase>; };
