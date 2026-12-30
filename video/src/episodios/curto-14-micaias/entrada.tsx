// Entrada leve: só este curto. Uso: ENTRY=src/episodios/curto-14-micaias/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { QUADROS } from "./comum";
import { Micaias14 } from ".";
registerRoot(() => <Composition id="Micaias14" component={Micaias14} durationInFrames={QUADROS} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />);
