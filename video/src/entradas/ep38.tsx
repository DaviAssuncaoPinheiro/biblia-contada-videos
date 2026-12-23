// Entrada leve: só o ep. 38 (ENTRY=src/entradas/ep38.tsx node tools/stills4.mjs Mulheres38Mudo ...)
import { Composition, registerRoot } from "remotion";
import { Ep38, QUADROS_EP38 } from "../episodios/38-mulheres-que-todo-mundo-julgou";
import { FolhaKit38 } from "../episodios/38-mulheres-que-todo-mundo-julgou/folhaKit";
import { Capa38 } from "../episodios/38-mulheres-que-todo-mundo-julgou/capa";
registerRoot(() => <>
  <Composition id="Mulheres38Mudo" component={Ep38} durationInFrames={QUADROS_EP38} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
  <Composition id="FolhaKit38" component={FolhaKit38} durationInFrames={10} fps={30} width={1920} height={1080} />
  <Composition id="CapaMulheres38" component={Capa38} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
  <Composition id="CapaMulheres38Vertical" component={Capa38} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
</>);
