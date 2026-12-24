// Entrada leve: só este curto. Uso: ENTRY=src/episodios/curto-12-jaco/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { Ficha } from "./ficha";
import { DUR, Luta } from "./luta";
import { QUADROS } from "./comum";
import { Jaco12 } from ".";
import { GanchoB, QUADROS_B } from "./ganchoB";
registerRoot(() => <><Composition id="Ficha" component={Ficha} durationInFrames={30} fps={30} width={1080} height={1920} /><Composition id="Luta" component={Luta} durationInFrames={DUR} fps={30} width={1080} height={1920} /><Composition id="GanchoB" component={GanchoB} durationInFrames={QUADROS_B} fps={30} width={1080} height={1920} /><Composition id="Jaco12" component={Jaco12} durationInFrames={QUADROS} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} /></>);
