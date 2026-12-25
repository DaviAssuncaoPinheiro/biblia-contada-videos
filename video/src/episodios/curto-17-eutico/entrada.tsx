// Entrada leve: só este curto. Uso: ENTRY=src/episodios/curto-17-eutico/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { QUADROS } from "./comum";
import { Eutico17 } from "./desenho";
import { Ficha } from "./ficha";
registerRoot(() => <><Composition id="Ficha17" component={Ficha} durationInFrames={10} fps={30} width={1080} height={1920} /><Composition id="Eutico17" component={Eutico17} durationInFrames={QUADROS} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} /></>);
