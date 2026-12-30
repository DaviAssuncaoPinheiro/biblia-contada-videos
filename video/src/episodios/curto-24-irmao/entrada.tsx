// Entrada leve: só este curto. Uso: ENTRY=src/episodios/curto-24-irmao/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { QUADROS } from "./comum";
import { Irmao24 } from "./index";
registerRoot(() => <Composition id="Irmao24" component={Irmao24} durationInFrames={QUADROS} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />);
