// Curto 09 — QUADRO 0 compartilhado: a imagem do gancho (quadro 0 = CAPA) e do LOOP (últimos ~0,6 s do final).
// O gancho (0 s) e o final (fim de F2) usam EXATAMENTE estas peças, para o loop fechar liso.
// Uso num Plano: { de, cam: CAM_QUADRO0, cena: (a) => <CenaQuadro0 a={a} golpe={...} />, hud: (a) => <PlacaQuadro0 a={a} /> }
import React from "react";
import type { Plano } from "./comum";
import { ir } from "./comum";
import { CASA9, ExteriorCasa9, Letreiro9, Sombra } from "./elenco_portas";
import type { SombraProps } from "./elenco_portas";

const Q = CASA9;
export const TITULO_PLACA: [string, string] = ["O DIABO NÃO", "PODE ENTRAR"];

/** câmera do quadro 0: empurra de 1,04 a 1,10 em volta de (540, 1000) ao longo do plano */
export const CAM_QUADRO0: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, Q.cam.z0, Q.cam.z1), Q.cam.x, Q.cam.y];

/**
 * Cena do quadro 0 (vai DENTRO da câmera): noite azul-roxa, casinha com janelas quentes, cúpula dourada forte,
 * Sombra grande à esquerda em pose "golpe" batendo a garra na cúpula.
 * golpe: progresso do impacto 0..1 (onda de choque + faíscas no ponto CASA9.impacto; 0 ou 1 = sem faísca). Padrão 0,22 (a capa).
 * recua: 0..1 empurra a Sombra pra trás (o módulo anima depois do golpe). sombra: sobrescreve props da Sombra (pose, queimada…).
 */
export const CenaQuadro0: React.FC<{ a: number; golpe?: number; recua?: number; sombra?: Partial<Omit<SombraProps, "a">>; cupula?: number; dourada?: number; id?: string }> = ({
  a, golpe = 0.22, recua = 0, sombra, cupula = 1, dourada = 0, id = "q0",
}) => {
  // a garra afunda um pouquinho na barreira no começo do golpe e volta
  const empurra = golpe > 0 && golpe < 1 ? Math.sin(Math.PI * Math.min(1, golpe / 0.35)) * 10 : 0;
  const sx = Q.sombra.x - 60 * recua - empurra * 0.4, sy = Q.sombra.y;
  return (
    <ExteriorCasa9 a={a} id={id} cupula={cupula} dourada={dourada} janelas={[1, 1, 1]}
      impacto={{ x: Q.impacto[0], y: Q.impacto[1], k: golpe }}
      naFrente={
        <g transform={`translate(${sx.toFixed(1)} ${sy})`}>
          <Sombra a={a} pose="golpe" s={Q.sombra.s} garra={1} brilho={0.9} olhos={1} sorriso={1} id={`${id}Sb`} {...sombra} />
        </g>
      } />
  );
};

/** placa do topo (HUD, fora da câmera): "O DIABO NÃO / PODE ENTRAR" — já está na tela no quadro 0 (sem pop) */
export const PlacaQuadro0: React.FC<{ a: number; de?: number; ate?: number }> = ({ a, de = -10, ate }) => (
  <Letreiro9 a={a} de={de} ate={ate} linhas={TITULO_PLACA} destaque="PODE ENTRAR" x={Q.placa[0]} y={Q.placa[1]} tam={88} id="q0Pl" />
);
