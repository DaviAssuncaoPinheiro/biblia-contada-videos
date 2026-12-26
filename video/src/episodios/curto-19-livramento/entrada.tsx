// Entrada leve: só este curto. Uso: ENTRY=src/episodios/curto-19-livramento/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { QUADROS } from "./comum";
import { Livramento19 } from "./index";
registerRoot(() => <Composition id="Livramento19" component={Livramento19} durationInFrames={QUADROS} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />);
