// Entrada leve: só este curto. Uso: ENTRY=src/episodios/curto-13-jonatas/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { Ficha13 } from "./ficha";
import { DUR13, Prova13 } from "./prova";
registerRoot(() => <><Composition id="Ficha13" component={Ficha13} durationInFrames={30} fps={30} width={1080} height={1920} /><Composition id="Prova13" component={Prova13} durationInFrames={DUR13} fps={30} width={1080} height={1920} /></>);
