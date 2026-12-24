// Anúncio V1 "57 quilos" (vertical 1080x1920, 30 fps, ~32 s) + corte 4:5 (faixa y 285–1635) + capa (= quadro 0).
// Decupagem: episodios/anuncio-v1-57-quilos/decupagem.md. Gravações do site: episodios/anuncio-v1-57-quilos/gravacoes.mjs.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Montagem } from "./montagem";
import { PLANOS_GANCHO } from "./gancho";
import { PLANOS_SITE } from "./site";
import { PLANOS_OFERTA } from "./oferta";
import type { Plano } from "./comum";
export { QUADROS_ANUNCIO_V1 } from "./comum";

export const PLANOS_V1: Plano[] = [...PLANOS_GANCHO, ...PLANOS_SITE, ...PLANOS_OFERTA].sort((x, y) => x.de - y.de);
export const INICIOS_V1 = PLANOS_V1.map((p) => p.de);

/** corte 4:5: mostra a faixa central y 285–1635 do 9:16 */
const Y_4X5 = 285;
export const AnuncioV1: React.FC<{ semAudio?: boolean; formato?: "9x16" | "4x5" }> = ({ semAudio, formato = "9x16" }) => {
  if (formato === "4x5") {
    return (
      <AbsoluteFill style={{ overflow: "hidden", background: "#fff" }}>
        <div style={{ position: "absolute", left: 0, top: -Y_4X5, width: 1080, height: 1920 }}>
          <Montagem planos={PLANOS_V1} semAudio={semAudio} />
        </div>
      </AbsoluteFill>
    );
  }
  return <Montagem planos={PLANOS_V1} semAudio={semAudio} />;
};

/** capa = quadro 0 (mesma imagem, mesma placa "A COURAÇA DE GOLIAS PESAVA [?? KG]", mesma faixa de preço; sem legenda) */
export const CapaAnuncioV1: React.FC = () => <Montagem planos={PLANOS_V1} semAudio aFixo={0} semLegenda />;
