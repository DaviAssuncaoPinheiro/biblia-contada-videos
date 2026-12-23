// Entrada leve: só o ep. 28 (ENTRY=src/entradas/ep28.tsx node tools/stills4.mjs Presepio28Mudo ...)
import { Composition, registerRoot } from "remotion";
import { Ep28, QUADROS_EP28 } from "../episodios/28-presepio-que-nao-esta-na-biblia";
import { FolhaKit28 } from "../episodios/28-presepio-que-nao-esta-na-biblia/folhaKit";
import { Capa28 } from "../episodios/28-presepio-que-nao-esta-na-biblia/capa";
registerRoot(() => <>
  <Composition id="Presepio28Mudo" component={Ep28} durationInFrames={QUADROS_EP28} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
  <Composition id="FolhaKit28" component={FolhaKit28} durationInFrames={2} fps={30} width={1920} height={1080} />
  <Composition id="CapaPresepio28" component={Capa28} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
  <Composition id="CapaPresepio28Vertical" component={Capa28} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
</>);
