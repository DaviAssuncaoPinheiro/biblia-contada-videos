// PROVISÓRIO — o agente do GANCHO (parte 1) substitui este arquivo, MANTENDO estes nomes exportados.
// Quadro 0 = capa = imagem mais dramática. O FINAL (parte 6) usa estas peças no plano de loop, para o último quadro emendar no quadro 0.
import React from "react";
import { H } from "./comum";

/** cena do quadro 0 sem o título (fundo + personagens), num instante t relativo ao início do vídeo; t ∈ [−0,8, 0] é a preparação do loop */
export const CenaQuadro0: React.FC<{ t: number }> = ({ t }) => <H><rect x={0} y={0} width={1920} height={1080} fill="#f3e6c8" /><text x={1300} y={600} fontSize={60}>quadro 0 ({t.toFixed(2)})</text></H>;
/** título gigante do quadro 0 ("DEUS NÃO ACEITA" + subtítulo), visível desde t = 0; k = 0..1 entrada (no loop entra antes) */
export const TituloQuadro0: React.FC<{ k?: number }> = ({ k = 1 }) => <H><text x={520} y={420} fontSize={150} opacity={k}>DEUS NÃO ACEITA</text></H>;
/** câmera do quadro 0 (constante) — [zoom, cx, cy] */
export const CAM_Q0: [number, number, number] = [1, 960, 540];
