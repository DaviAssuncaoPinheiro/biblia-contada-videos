// Anúncio V2 — "Jesus e os passarinhos" (Meta, lote 1). Vertical 1080x1920, 30 fps, ≈ 25,7 s; corte 4:5 (1080x1350) e capa.
// Abertura no estilo mascote (abertura.tsx) → produto e oferta no estilo do site (produto.tsx). Legenda queimada (legenda.tsx).
// Decupagem: episodios/anuncio-v2-sentimentos/decupagem.md. Zona segura 9:16: nada importante acima de y 260 nem abaixo de y 1500.
// O corte 4:5 mostra a faixa y 262–1612 do quadro vertical.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Papel } from "../../stories/01-site/comum";
import { FPS, QUADROS, DURACAO, SITE, FONTES_OK } from "./comum";
import type { Plano, Cam } from "./comum";
import { PLANOS_ABERTURA } from "./abertura";
import { PLANOS_PRODUTO } from "./produto";
import { Legenda } from "./legenda";

export const QUADROS_ANUNCIO_V2 = QUADROS;
export const PLANOS_V2: Plano[] = [...PLANOS_ABERTURA, ...PLANOS_PRODUTO].sort((x, y) => x.de - y.de);
/** topo do recorte 4:5 dentro do quadro vertical */
export const TOPO_4X5 = 262;
void FONTES_OK;

const camCss = ([z, x, y]: Cam): React.CSSProperties => {
  const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z);
  const cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z);
  return { transform: `translate(540px, 960px) scale(${z}) translate(${-cx}px, ${-cy}px)`, transformOrigin: "0 0" };
};

/** o quadro vertical inteiro (1080x1920) no tempo a */
const Quadro: React.FC<{ a: number }> = ({ a }) => {
  let i = 0;
  while (i + 1 < PLANOS_V2.length && PLANOS_V2[i + 1].de <= a) i++;
  const p = PLANOS_V2[i], ate = PLANOS_V2[i + 1]?.de ?? DURACAO;
  const cam = p.cam ? p.cam(a, p.de, ate) : ([1, 540, 960] as Cam);
  // cortes secos (o dono pediu sem flash branco nos cortes)
  return (
    <AbsoluteFill style={{ background: p.site ? SITE.fundo : "#eadfc6", overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs /><Defs2 /></svg>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, ...camCss(cam) }}>
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{p.cena(a)}</svg>
      </div>
      {p.html?.(a)}
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {p.hud?.(a)}
      </svg>
      {!p.site && <Papel />}
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <Legenda a={a} />
      </svg>
    </AbsoluteFill>
  );
};

export const AnuncioV2: React.FC<{ semAudio?: boolean; formato?: "9x16" | "4x5" }> = ({ semAudio, formato = "9x16" }) => {
  const a = useCurrentFrame() / FPS;
  const audio = !semAudio && <Audio src={staticFile("anuncios/v2-sentimentos/mix.wav")} />;
  if (formato === "4x5") {
    return (
      <AbsoluteFill style={{ background: "#fff", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: -TOPO_4X5, width: 1080, height: 1920 }}><Quadro a={a} /></div>
        {audio}
      </AbsoluteFill>
    );
  }
  return <AbsoluteFill><Quadro a={a} />{audio}</AbsoluteFill>;
};

/** capa vertical = o QUADRO 0 (Jesus apontando os passarinhos + "JESUS E A ANSIEDADE") */
export const CapaAnuncioV2: React.FC = () => <AbsoluteFill><Quadro a={0} /></AbsoluteFill>;
