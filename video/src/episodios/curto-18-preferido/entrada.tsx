// Entrada leve: só este curto. Uso: ENTRY=src/episodios/curto-18-preferido/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { QUADROS } from "./comum";
import { Preferido18 } from "./index";
registerRoot(() => <Composition id="Preferido18" component={Preferido18} durationInFrames={QUADROS} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />);
