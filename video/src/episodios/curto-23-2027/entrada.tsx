// Entrada leve: só este curto. Uso: ENTRY=src/episodios/curto-23-2027/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { QUADROS } from "./comum";
import { Ano23 } from "./index";
registerRoot(() => <Composition id="Ano23" component={Ano23} durationInFrames={QUADROS} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />);
