// Curto 08 — QUADRO 0 compartilhado: a imagem do gancho (quadro 0) e do LOOP (último plano do final).
// O gancho (0 s) e o final (fim de F2) usam EXATAMENTE estas peças, para o loop fechar liso.
// Uso num Plano: { de, cam: CAM_QUADRO0, cena: (a) => <CenaQuadro0 a={a} raio={...} />, hud: (a) => <PlacaQuadro0 a={a} /> }
import React from "react";
import type { Plano } from "./comum";
import { ir } from "./comum";
import { MAR_QUADRO0, MarTempestade, PedroNaAgua, PlacaTresPalavras } from "./elenco_mar";
import type { PlacaTresPalavrasProps } from "./elenco_mar";

const Q = MAR_QUADRO0;
export const TITULO_PLACA: [string, string] = ["A ORAÇÃO MAIS RÁPIDA", "DA BÍBLIA"];

/** câmera do quadro 0: empurra de 1,08 a 1,16 em volta de (540, 1100) ao longo do plano */
export const CAM_QUADRO0: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, Q.cam.z0, Q.cam.z1), Q.cam.x, Q.cam.y];

/** cena do quadro 0 (vai DENTRO da câmera): mar em tempestade + Pedro em close afundando + onda/chuva da frente.
 *  raio: intensidade do relâmpago (0..1). agua: nível (0,3 no quadro 0). id: mude se houver dois no mesmo quadro. */
export const CenaQuadro0: React.FC<{ a: number; raio?: number; agua?: number; braco?: number; onda?: number; id?: string }> = ({
  a, raio = 0, agua = Q.pedro.agua, braco = Q.pedro.braco, onda = 0, id = "q0",
}) => (
  <g>
    <MarTempestade a={a} raio={raio} parte="fundo" horizonte={Q.horizonte} raioX={Q.raioX} raioY={Q.raioY} id={`${id}Mar`} />
    <g transform={`translate(${Q.pedro.x} ${Q.pedro.y}) scale(${Q.pedro.s})`}>
      <PedroNaAgua a={a} agua={agua} braco={braco} expr="pavor" olhar={[-1, -2]} id={`${id}Pd`} />
    </g>
    <MarTempestade a={a} parte="frente" frente={Q.frente} onda={onda} id={`${id}Mar`} />
  </g>
);

/** placa do topo (HUD, fora da câmera) com 3 "?" — mesma posição do quadro 0 */
export const PlacaQuadro0: React.FC<{ a: number } & Partial<Omit<PlacaTresPalavrasProps, "a">>> = ({ a, ...p }) => (
  <g transform={`translate(${Q.placa[0]} ${Q.placa[1]})`}>
    <PlacaTresPalavras a={a} titulo={TITULO_PLACA} slots={[null, null, null]} id="q0Pl" {...p} />
  </g>
);
