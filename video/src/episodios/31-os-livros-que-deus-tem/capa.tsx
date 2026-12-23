// Capas do ep. 31: os quatro livros empilhados em leque e o dourado aberto na luz, com a ovelhinha espantada.
import React from "react";
import { CapaBase } from "../../estilo/v2/capaBase";
import { Ov } from "./comum";
import { Livro31, LivroFechado31, Placa, TxtPag } from "./kit31";
const Fechados: React.FC = () => <>{(["dias", "bem", "fez"] as const).map((q, i) => <g key={q} transform={`translate(${-330 + i * 330} ${[20, -30, 20][i]}) rotate(${[-10, 0, 10][i]})`}><LivroFechado31 qual={q} n={String(i + 1)} s={0.82} /></g>)}</>;
const Aberto: React.FC<{ s: number }> = ({ s }) => <Livro31 qual="vida" a={0} s={s} luz={0} esq={<g>{[-190, -110, -30, 50, 130, 210].map((y, i) => <path key={i} d={`M-180 ${y} q45 -9 90 0 t90 0 t${60 + ((i * 53) % 80)} 0`} fill="none" stroke="#a48d6f" strokeWidth={9} strokeLinecap="round" />)}</g>} dir={<g><TxtPag y={-60} linhas={[["TEM O", 120], ["*SEU NOME?*", 98]]} /><path d="M-190 150 L190 150" stroke="#c8392b" strokeWidth={12} strokeDasharray="28 16" strokeLinecap="round" /></g>} />;
export const Capa31: React.FC<{ vertical?: boolean }> = ({ vertical: v }) => <CapaBase vertical={v} chao="#e2c08a">
  <g filter="url(#t2)"><g transform={v ? "translate(540 960) scale(0.92)" : "translate(1160 400) scale(0.84)"}><Fechados /></g><g transform={v ? "translate(560 1340) rotate(-2)" : "translate(1160 760) rotate(-2)"}><Aberto s={v ? 0.98 : 1.12} /></g>
    <Ov id="qo" a={0} k={1} x={v ? 230 : 310} y={v ? 1850 : 1240} s={v ? 1.75 : 2.6} expr="surpresa" vira={0.5} olho={[20, -12]} maoE={[-78, -192]} maoD={[86, -204]} /></g>
  {v ? <Placa x={540} y={540} w={1000} rot={-1.6} linhas={[["DEUS TEM *4 LIVROS*", 116], ["SOBRE VOCÊ", 116]]} /> : <Placa x={960} y={126} w={1660} rot={-1.2} linhas={[["DEUS TEM *4 LIVROS* SOBRE VOCÊ", 112]]} />}</CapaBase>;
