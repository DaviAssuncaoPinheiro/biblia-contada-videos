// Entrada leve: só o ep. 35 (ENTRY=src/entradas/ep35.tsx node tools/stills4.mjs Jesus35Mudo ...)
import { Composition, registerRoot } from "remotion";
import { Ep35, QUADROS_EP35 } from "../episodios/35-o-que-jesus-nunca-fez";
import { Capa35 } from "../episodios/35-o-que-jesus-nunca-fez/capa";
import { FolhaKit35 } from "../episodios/35-o-que-jesus-nunca-fez/folhaKit";
registerRoot(() => <>
  <Composition id="Jesus35Mudo" component={Ep35} durationInFrames={QUADROS_EP35} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
  <Composition id="FolhaKit35" component={FolhaKit35} durationInFrames={6} fps={30} width={1920} height={1080} />
  <Composition id="CapaJesus35" component={Capa35} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
  <Composition id="CapaJesus35Vertical" component={Capa35} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
</>);
