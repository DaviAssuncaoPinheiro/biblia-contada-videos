import React from "react";
import { Composition } from "remotion";
import { Prova } from "./prova";
import { FolhaGlobi1, FolhaGlobi2, MovGlobi } from "./folhas/globi";
import { PerfilGlobi } from "./folhas/perfil";
import { CapaAcido, CapaAcidoV } from "./ep01/capa";
import { CapaMetab, CapaMetabV } from "./ep02/capa";
import { CapaAntib, CapaAntibV } from "./ep03/capa";
import { Episodio01, QUADROS_EP01 } from "./ep01";
import { REG_ELENCO } from "./folhas/registroElenco";
import { Episodio02, QUADROS_EP02 } from "./ep02";
import { Episodio03, QUADROS_EP03 } from "./ep03";
import { REG_CENARIO } from "./folhas/registroCenario";
import { REG_ELENCO2 } from "./folhas/registroElenco2";
import { REG_FX } from "./folhas/registroFx";
import { REG_EP02_A } from "./folhas/registroEp02A";
import { REG_EP02_B } from "./folhas/registroEp02B";
import { REG_EP02_C } from "./folhas/registroEp02C";
import { REG_EP02_D } from "./folhas/registroEp02D";
import { REG_EP03_A } from "./folhas/registroEp03A";
import { REG_EP03_B } from "./folhas/registroEp03B";
import { REG_EP03_C } from "./folhas/registroEp03C";
const W = { fps: 30, width: 1920, height: 1080 } as const;
export const RaizCorpo: React.FC = () => (
  <>
    <Composition id="Prova" component={Prova} durationInFrames={300} {...W} />
    <Composition id="FolhaGlobi1" component={FolhaGlobi1} durationInFrames={1} {...W} />
    <Composition id="FolhaGlobi2" component={FolhaGlobi2} durationInFrames={1} {...W} />
    <Composition id="MovGlobi" component={MovGlobi} durationInFrames={240} {...W} />
    <Composition id="PerfilGlobi" component={PerfilGlobi} durationInFrames={1} fps={30} width={1080} height={1080} />
    <Composition id="CapaAcido" component={CapaAcido} durationInFrames={1} {...W} />
    <Composition id="CapaAcidoV" component={CapaAcidoV} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="CapaMetab" component={CapaMetab} durationInFrames={1} {...W} />
    <Composition id="CapaMetabV" component={CapaMetabV} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="CapaAntib" component={CapaAntib} durationInFrames={1} {...W} />
    <Composition id="CapaAntibV" component={CapaAntibV} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="AcidoMudo" component={Episodio01} durationInFrames={QUADROS_EP01} {...W} />
    <Composition id="MetabolismoMudo" component={Episodio02} durationInFrames={QUADROS_EP02} {...W} />
    <Composition id="AntibioticoMudo" component={Episodio03} durationInFrames={QUADROS_EP03} {...W} />
    {[...REG_ELENCO, ...REG_ELENCO2, ...REG_CENARIO, ...REG_FX, ...REG_EP02_A, ...REG_EP02_B, ...REG_EP02_C, ...REG_EP02_D, ...REG_EP03_A, ...REG_EP03_B, ...REG_EP03_C].map((r) => <Composition key={r.id} id={r.id} component={r.component} durationInFrames={r.frames} {...W} />)}
  </>
);
