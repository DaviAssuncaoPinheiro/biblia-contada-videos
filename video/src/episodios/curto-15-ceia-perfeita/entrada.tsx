// Entrada leve: só este curto. Uso: ENTRY=src/episodios/curto-15-ceia-perfeita/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { QUADROS } from "./comum";
import { Ceia15 } from ".";
registerRoot(() => <Composition id="Ceia15" component={Ceia15} durationInFrames={QUADROS} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />);
