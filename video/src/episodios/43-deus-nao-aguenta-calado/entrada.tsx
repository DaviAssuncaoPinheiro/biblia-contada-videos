// Entrada leve: só o ep. 43. Uso: ENTRY=src/episodios/43-deus-nao-aguenta-calado/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { QUADROS } from "./comum";
import { Capa43, CapaV43 } from "./capa";
import { Folha43 } from "./folha";
import { Ep43 } from ".";
registerRoot(() => <><Composition id="Ep43" component={Ep43} durationInFrames={QUADROS} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} /><Composition id="Folha43" component={Folha43} durationInFrames={10} fps={30} width={1920} height={1080} /><Composition id="Capa43" component={Capa43} durationInFrames={1} fps={30} width={1920} height={1080} /><Composition id="CapaV43" component={CapaV43} durationInFrames={1} fps={30} width={1080} height={1920} /></>);
