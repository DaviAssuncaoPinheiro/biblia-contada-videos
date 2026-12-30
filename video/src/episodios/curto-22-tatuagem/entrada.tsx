// Entrada leve: só este curto. Uso: ENTRY=src/episodios/curto-22-tatuagem/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { QUADROS } from "./comum";
import { Tatuagem22 } from "./index";
registerRoot(() => <Composition id="Tatuagem22" component={Tatuagem22} durationInFrames={QUADROS} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />);
