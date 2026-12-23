// Entrada leve: só o ep. 27 (ENTRY=src/entradas/ep27.tsx node tools/stills4.mjs Ceu27Mudo ...)
import { Composition, registerRoot } from "remotion";
import { Ep27, QUADROS_EP27 } from "../episodios/27-nao-vai-existir-no-ceu";
import { FolhaKit27 } from "../episodios/27-nao-vai-existir-no-ceu/folhaKit";
import { Capa27 } from "../episodios/27-nao-vai-existir-no-ceu/capa";
registerRoot(() => <>
  <Composition id="Ceu27Mudo" component={Ep27} durationInFrames={QUADROS_EP27} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
  <Composition id="FolhaKit27" component={FolhaKit27} durationInFrames={2} fps={30} width={1920} height={1080} />
  <Composition id="Ceu27" component={Ep27} durationInFrames={QUADROS_EP27} fps={30} width={1920} height={1080} defaultProps={{ semAudio: false }} />
  <Composition id="CapaCeu27" component={Capa27} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
  <Composition id="CapaCeu27Vertical" component={Capa27} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
</>);
