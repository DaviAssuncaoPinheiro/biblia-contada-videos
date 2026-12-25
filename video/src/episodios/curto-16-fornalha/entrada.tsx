// Entrada leve: só este curto. Uso: ENTRY=src/episodios/curto-16-fornalha/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { QUADROS } from "./comum";
import { Fornalha16 } from "./desenho";
registerRoot(() => <Composition id="Fornalha16" component={Fornalha16} durationInFrames={QUADROS} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />);
