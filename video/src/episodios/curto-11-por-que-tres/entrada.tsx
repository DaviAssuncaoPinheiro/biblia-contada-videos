// Entrada leve: só este curto (bundle rápido para revisão e render). Uso: ENTRY=src/episodios/curto-11-por-que-tres/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { Capa11, PorQueTres11, QUADROS } from ".";
registerRoot(() => <><Composition id="CapaPorQueTres" component={Capa11} durationInFrames={1} fps={30} width={1080} height={1920} /><Composition id="PorQueTresMudo" component={PorQueTres11} durationInFrames={QUADROS} fps={30} width={1080} height={1920} defaultProps={{ semAudio: true }} /></>);
