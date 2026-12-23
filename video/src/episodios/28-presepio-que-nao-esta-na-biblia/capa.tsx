// Capas do ep. 28: as três coroas empilhadas na ovelhinha, dois "reis" de turbante com cara de susto.
import React from "react";
import { CapaBase } from "../../estilo/v2/capaBase";
import { Ov, Ps } from "./comum";
import { MAGOS, Placa } from "./kit28";
import { Coroa28 } from "./planos1";
const Cena: React.FC<{ v?: boolean }> = ({ v }) => { const cx = v ? 540 : 960, y = v ? 1850 : 1330, s = v ? 2.5 : 2.5, topo = y - 300 * s, dx = v ? 330 : 570; return <g filter="url(#t2)">
  <Ps id="q1" a={0} x={cx - dx} y={y - 20} s={v ? 2.4 : 2.6} {...MAGOS[0]} expr="espanto" olho={[7, -5]} maoE={[-60, -130]} maoD={[60, -130]} /><Ps id="q2" a={0} x={cx + dx} y={y - 20} s={v ? 2.4 : 2.6} {...MAGOS[1]} expr="espanto" olho={[-7, -5]} maoE={[-60, -130]} maoD={[60, -130]} />
  <Ov id="qo" a={0} k={1} x={cx} y={y} s={s} expr="surpresa" olho={[0, -16]} maoE={[-78, -200]} maoD={[78, -200]} />
  {["#6f93b8", "#e2705a", "#6fab69"].map((c, i) => <g key={c} transform={`translate(${cx + (i - 1) * 12} ${topo + 8 - i * 96}) rotate(${(i - 1) * 7})`}><Coroa28 s={1.25} cor={c} /></g>)}</g>; };
export const Capa28: React.FC<{ vertical?: boolean }> = ({ vertical }) => <CapaBase vertical={vertical} ceu="#cfe6ec" raio="#e4f1ee" chao="#bcd08e"><Cena v={vertical} />{vertical ? <Placa x={540} y={520} w={1000} rot={-1.6} linhas={[["SEU PRESÉPIO", 140], ["*TÁ ERRADO*", 168]]} /> : <Placa x={960} y={152} w={1240} rot={-1.4} linhas={[["SEU PRESÉPIO *TÁ ERRADO*", 118]]} />}</CapaBase>;
