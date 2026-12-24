// Entrada leve: só este curto. Uso: ENTRY=src/episodios/curto-13-jonatas/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { Ficha13 } from "./ficha";
import { DUR13, Prova13 } from "./prova";
import { QUADROS } from "./comum";
import { CapaA13, CapaB13 } from "./capas";
import { Jonatas13 } from ".";
import { GanchoB13, QUADROS_B } from "./ganchoB";
registerRoot(() => <><Composition id="Ficha13" component={Ficha13} durationInFrames={30} fps={30} width={1080} height={1920} /><Composition id="Prova13" component={Prova13} durationInFrames={DUR13} fps={30} width={1080} height={1920} /><Composition id="Jonatas13" component={Jonatas13} durationInFrames={QUADROS} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} /><Composition id="GanchoB13" component={GanchoB13} durationInFrames={QUADROS_B} fps={30} width={1080} height={1920} /><Composition id="CapaA13" component={CapaA13} durationInFrames={1} fps={30} width={1080} height={1920} /><Composition id="CapaB13" component={CapaB13} durationInFrames={1} fps={30} width={1080} height={1920} /></>);
