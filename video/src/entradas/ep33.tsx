// Entrada leve: só o ep. 33 (ENTRY=src/entradas/ep33.tsx node tools/stills4.mjs Diabo33Mudo ...)
import { Composition, registerRoot } from "remotion";
import { Ep33, QUADROS_EP33 } from "../episodios/33-o-que-o-diabo-nao-sabe";
import { Capa33 } from "../episodios/33-o-que-o-diabo-nao-sabe/capa";
import { FolhaKit33 } from "../episodios/33-o-que-o-diabo-nao-sabe/folhaKit";
registerRoot(() => <>
  <Composition id="Diabo33Mudo" component={Ep33} durationInFrames={QUADROS_EP33} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
  <Composition id="FolhaKit33" component={FolhaKit33} durationInFrames={5} fps={30} width={1920} height={1080} />
  <Composition id="CapaDiabo33" component={Capa33} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
  <Composition id="CapaDiabo33Vertical" component={Capa33} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
</>);
