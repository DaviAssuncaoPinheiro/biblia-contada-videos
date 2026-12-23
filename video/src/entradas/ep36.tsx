// Entrada leve: só o ep. 36 (ENTRY=src/entradas/ep36.tsx node tools/stills4.mjs Prometeu36Mudo ...)
import { Composition, registerRoot } from "remotion";
import { Ep36, QUADROS_EP36 } from "../episodios/36-o-que-deus-nunca-prometeu";
import { FolhaKit36 } from "../episodios/36-o-que-deus-nunca-prometeu/folhaKit";
import { Capa36 } from "../episodios/36-o-que-deus-nunca-prometeu/capa";
registerRoot(() => <>
  <Composition id="Prometeu36Mudo" component={Ep36} durationInFrames={QUADROS_EP36} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
  <Composition id="FolhaKit36" component={FolhaKit36} durationInFrames={10} fps={30} width={1920} height={1080} />
  <Composition id="CapaPrometeu36" component={Capa36} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
  <Composition id="CapaPrometeu36Vertical" component={Capa36} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
</>);
