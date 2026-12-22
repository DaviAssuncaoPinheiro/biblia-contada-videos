// teste do ep. 24 em massinha 3D (não escolhido): ENTRY=src/teste/massinha24/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { Ep24, QUADROS_EP24 } from ".";
registerRoot(() => <Composition id="Ep24Mudo" component={() => <Ep24 mudo />} durationInFrames={QUADROS_EP24} fps={30} width={1920} height={1080} />);
