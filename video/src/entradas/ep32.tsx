// Entrada leve: só o ep. 32 (ENTRY=src/entradas/ep32.tsx node tools/stills4.mjs Jesus32Mudo ...)
import { Composition, registerRoot } from "remotion";
import { Ep32, QUADROS_EP32 } from "../episodios/32-o-que-jesus-ta-fazendo-agora";
import { FolhaKit32 } from "../episodios/32-o-que-jesus-ta-fazendo-agora/folhaKit";
import { Capa32 } from "../episodios/32-o-que-jesus-ta-fazendo-agora/capa";
registerRoot(() => <>
  <Composition id="Jesus32Mudo" component={Ep32} durationInFrames={QUADROS_EP32} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
  <Composition id="FolhaKit32" component={FolhaKit32} durationInFrames={4} fps={30} width={1920} height={1080} />
  <Composition id="CapaJesus32" component={Capa32} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
  <Composition id="CapaJesus32Vertical" component={Capa32} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
</>);
