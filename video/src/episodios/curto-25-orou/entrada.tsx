// Entrada leve: só este curto. Uso: ENTRY=src/episodios/curto-25-orou/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { QUADROS } from "./comum";
import { Orou25 } from "./index";
registerRoot(() => <Composition id="Orou25" component={Orou25} durationInFrames={QUADROS} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />);
