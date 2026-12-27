// Entrada leve: só este curto. Uso: ENTRY=src/episodios/curto-20-oracoes/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { QUADROS } from "./comum";
import { Oracoes20 } from "./index";
registerRoot(() => <Composition id="Oracoes20" component={Oracoes20} durationInFrames={QUADROS} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />);
