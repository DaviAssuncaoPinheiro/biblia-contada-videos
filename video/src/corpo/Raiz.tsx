import React from "react";
import { Composition } from "remotion";
import { Prova } from "./prova";
import { FolhaGlobi1, FolhaGlobi2, MovGlobi } from "./folhas/globi";
import { Episodio01, QUADROS_EP01 } from "./ep01";
import { REG_ELENCO } from "./folhas/registroElenco";
import { REG_CENARIO } from "./folhas/registroCenario";
import { REG_ELENCO2 } from "./folhas/registroElenco2";
import { REG_FX } from "./folhas/registroFx";
const W = { fps: 30, width: 1920, height: 1080 } as const;
export const RaizCorpo: React.FC = () => (
  <>
    <Composition id="Prova" component={Prova} durationInFrames={300} {...W} />
    <Composition id="FolhaGlobi1" component={FolhaGlobi1} durationInFrames={1} {...W} />
    <Composition id="FolhaGlobi2" component={FolhaGlobi2} durationInFrames={1} {...W} />
    <Composition id="MovGlobi" component={MovGlobi} durationInFrames={240} {...W} />
    <Composition id="AcidoMudo" component={Episodio01} durationInFrames={QUADROS_EP01} {...W} />
    {[...REG_ELENCO, ...REG_ELENCO2, ...REG_CENARIO, ...REG_FX].map((r) => <Composition key={r.id} id={r.id} component={r.component} durationInFrames={r.frames} {...W} />)}
  </>
);
