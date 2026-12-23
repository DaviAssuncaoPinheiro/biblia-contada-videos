// Entrada leve: só o ep. 29 (ENTRY=src/entradas/ep29.tsx node tools/stills4.mjs Nao29Mudo ...)
import { Composition, registerRoot } from "remotion";
import { Ep29, QUADROS_EP29 } from "../episodios/29-o-que-deus-nao-faz-por-voce";
import { FolhaKit29 } from "../episodios/29-o-que-deus-nao-faz-por-voce/folhaKit";
registerRoot(() => <>
  <Composition id="Nao29Mudo" component={Ep29} durationInFrames={QUADROS_EP29} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
  <Composition id="FolhaKit29" component={FolhaKit29} durationInFrames={2} fps={30} width={1920} height={1080} />
</>);
