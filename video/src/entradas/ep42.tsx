// Entrada leve: só o ep. 42 (ENTRY=src/entradas/ep42.tsx node tools/stills4.mjs Deixou42Mudo ...)
import { Composition, registerRoot } from "remotion";
import { Ep42, QUADROS_EP42 } from "../episodios/42-jesus-deixou-ir-embora";
import { FolhaKit42 } from "../episodios/42-jesus-deixou-ir-embora/folhaKit";
registerRoot(() => <>
  <Composition id="Deixou42Mudo" component={Ep42} durationInFrames={QUADROS_EP42} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
  <Composition id="FolhaKit42" component={FolhaKit42} durationInFrames={2} fps={30} width={1920} height={1080} />
</>);
