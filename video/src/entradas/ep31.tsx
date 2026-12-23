// Entrada leve: só o ep. 31 (ENTRY=src/entradas/ep31.tsx node tools/stills4.mjs Livros31Mudo ...)
import { Composition, registerRoot } from "remotion";
import { Ep31, QUADROS_EP31 } from "../episodios/31-os-livros-que-deus-tem";
import { FolhaKit31 } from "../episodios/31-os-livros-que-deus-tem/folhaKit";
registerRoot(() => <>
  <Composition id="Livros31Mudo" component={Ep31} durationInFrames={QUADROS_EP31} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
  <Composition id="FolhaKit31" component={FolhaKit31} durationInFrames={2} fps={30} width={1920} height={1080} />
</>);
