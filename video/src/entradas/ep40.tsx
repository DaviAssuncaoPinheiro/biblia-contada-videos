// Entrada leve: só o ep. 40 (ENTRY=src/entradas/ep40.tsx node tools/stills4.mjs Hoje40Mudo ...)
import { Composition, registerRoot } from "remotion";
import { Ep40, QUADROS_EP40 } from "../episodios/40-deus-fez-por-voce-hoje";
import { Capa40 } from "../episodios/40-deus-fez-por-voce-hoje/capa";
import { FolhaKit40 } from "../episodios/40-deus-fez-por-voce-hoje/folhaKit";
registerRoot(() => <>
  <Composition id="Hoje40Mudo" component={Ep40} durationInFrames={QUADROS_EP40} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
  <Composition id="FolhaKit40" component={FolhaKit40} durationInFrames={10} fps={30} width={1920} height={1080} />
  <Composition id="CapaHoje40" component={Capa40} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
  <Composition id="CapaHoje40Vertical" component={Capa40} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
</>);
