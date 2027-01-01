// Entrada leve: só o ep. 45. Uso: ENTRY=src/episodios/45-casa-que-deus-nao-abencoa/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { Capa45Img } from "./capa";
import { Ep45, QUADROS_EP45 } from "./index";
registerRoot(() => <>
  <Composition id="Ep45" component={Ep45} durationInFrames={QUADROS_EP45} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
  <Composition id="Capa45" component={Capa45Img} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
  <Composition id="CapaV45" component={Capa45Img} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
</>);
