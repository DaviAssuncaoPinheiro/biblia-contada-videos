// Entrada leve: só o ep. 30 (ENTRY=src/entradas/ep30.tsx node tools/stills4.mjs Diabo30Mudo ...)
import { Composition, registerRoot } from "remotion";
import { Ep30, QUADROS_EP30 } from "../episodios/30-por-que-deus-nao-acaba-com-o-diabo";
import { FolhaKit30 } from "../episodios/30-por-que-deus-nao-acaba-com-o-diabo/folhaKit";
import { Capa30 } from "../episodios/30-por-que-deus-nao-acaba-com-o-diabo/capa";
registerRoot(() => <>
  <Composition id="Diabo30Mudo" component={Ep30} durationInFrames={QUADROS_EP30} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
  <Composition id="FolhaKit30" component={FolhaKit30} durationInFrames={2} fps={30} width={1920} height={1080} />
  <Composition id="CapaDiabo30" component={Capa30} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
  <Composition id="CapaDiabo30Vertical" component={Capa30} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
</>);
