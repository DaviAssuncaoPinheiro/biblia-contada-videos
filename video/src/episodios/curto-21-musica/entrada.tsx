// Entrada leve: só este curto. Uso: ENTRY=src/episodios/curto-21-musica/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { QUADROS } from "./comum";
import { Musica21 } from "./index";
registerRoot(() => <Composition id="Musica21" component={Musica21} durationInFrames={QUADROS} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />);
