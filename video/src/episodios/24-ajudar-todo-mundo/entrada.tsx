// entrada leve só do ep. 24 (render rápido): ENTRY=src/episodios/24-ajudar-todo-mundo/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { Ep24, QUADROS_EP24 } from ".";
import { Capa24 } from "./capa";
registerRoot(() => (
  <>
    <Composition id="Ep24Mudo" component={() => <Ep24 mudo />} durationInFrames={QUADROS_EP24} fps={30} width={1920} height={1080} />
    <Composition id="Capa" component={Capa24} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
    <Composition id="CapaV" component={Capa24} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
  </>
));
