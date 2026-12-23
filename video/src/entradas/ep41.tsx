// Entrada leve: só o ep. 41 (ENTRY=src/entradas/ep41.tsx node tools/stills4.mjs Parou41Mudo ...)
import { Composition, registerRoot } from "remotion";
import { Ep41, QUADROS_EP41 } from "../episodios/41-jesus-parou-por-uma-pessoa";
import { Capa41 } from "../episodios/41-jesus-parou-por-uma-pessoa/capa";
import { FolhaKit41 } from "../episodios/41-jesus-parou-por-uma-pessoa/folhaKit";
registerRoot(() => <>
  <Composition id="Parou41Mudo" component={Ep41} durationInFrames={QUADROS_EP41} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
  <Composition id="FolhaKit41" component={FolhaKit41} durationInFrames={10} fps={30} width={1920} height={1080} />
  <Composition id="CapaParou41" component={Capa41} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
  <Composition id="CapaParou41Vertical" component={Capa41} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
</>);
