// Entrada leve: só o ep. 44. Uso: ENTRY=src/episodios/44-tatuagem/entrada.tsx
import { Composition, registerRoot } from "remotion";
import { Capa44Img } from "./capa";
import { FolhaKit44 } from "./folhaKit";
import { Ep44, QUADROS_EP44 } from "./index";
registerRoot(() => <>
  <Composition id="Kit44" component={FolhaKit44} durationInFrames={30} fps={30} width={1920} height={1080} />
  <Composition id="Ep44" component={Ep44} durationInFrames={QUADROS_EP44} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
  <Composition id="Capa44" component={Capa44Img} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
  <Composition id="CapaV44" component={Capa44Img} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
</>);
