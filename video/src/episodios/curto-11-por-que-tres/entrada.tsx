// Entrada leve: só este curto (bundle rápido para revisão e render). Uso: ENTRY=src/episodios/curto-11-por-que-tres/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { PorQueTres11, QUADROS } from ".";
registerRoot(() => <Composition id="PorQueTresMudo" component={PorQueTres11} durationInFrames={QUADROS} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} />);
