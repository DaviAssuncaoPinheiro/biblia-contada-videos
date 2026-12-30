// Entrada leve: só este curto. Uso: ENTRY=src/episodios/curto-16-fornalha/entrada.tsx
import { Composition, Still, registerRoot } from "remotion";
import { QUADROS } from "./comum";
import { Capa16, Fornalha16 } from "./desenho";
registerRoot(() => <><Still id="Capa16" component={Capa16} width={1080} height={1920} /><Composition id="Fornalha16" component={Fornalha16} durationInFrames={QUADROS} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} /></>);
