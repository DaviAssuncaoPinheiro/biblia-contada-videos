// Referência: a mesma cena no estilo atual do canal (Tinta e Papel + Mascote v2).
import React from "react";
import { TintaDefs } from "../../estilo/tintaPapel";
import { SalaTia } from "../../episodios/23-e-pecado-ou-nao/quiz";
import { Base, Carteira, IRMAO, L, MAE, O, P } from "./comum";

export const Atual: React.FC = () => (
  <Base fundo="#f1ddb7">
    <TintaDefs />
    <SalaTia a={0} semSofa />
    <g filter="url(#t2)"><P x={400} y={1010} s={1.6} id="maeR" {...MAE} expr="fala" maoD={[100, -250]} dedoD vira={0.6} incl={4} /></g>
    <g filter="url(#t2)"><P x={1500} y={1020} s={1.8} esp id="irR" {...IRMAO} expr="triste" maoD={[122, -190]} maoE={[-30, -170]} vira={0.6} incl={-5} /></g>
    <g filter="url(#t2)"><O x={950} y={1050} s={2.25} id="ovR" expr="medo" maoD={[58, -124]} maoE={[-58, -124]} olhar={[3.2, -1]} vira={0.35} incl={5} reacao objPeito={<Carteira />} /></g>
    <g filter="url(#tinta)"><path d="M330 40 L1590 30 L1604 322 L322 332 Z" fill="#f6edd8" stroke={L} strokeWidth={8} strokeLinejoin="round" />
      <text x={960} y={142} textAnchor="middle" fontFamily="Lon" fontSize={102} fill={L}>VOCÊ TEM QUE</text><text x={960} y={284} textAnchor="middle" fontFamily="Lon" fontSize={140} fill="#b4452f">AJUDAR TODO MUNDO?</text></g>
  </Base>
);
