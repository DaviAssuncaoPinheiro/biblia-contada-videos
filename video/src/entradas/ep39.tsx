// Entrada leve: só o ep. 39 (ENTRY=src/entradas/ep39.tsx node tools/stills4.mjs Escolhidos39Mudo ...)
import { Composition, registerRoot } from "remotion";
import { Ep39, QUADROS_EP39 } from "../episodios/39-ninguem-escolheria";
import { Capa39 } from "../episodios/39-ninguem-escolheria/capa";
import { FolhaKit39 } from "../episodios/39-ninguem-escolheria/folhaKit";
registerRoot(() => <>
  <Composition id="Escolhidos39Mudo" component={Ep39} durationInFrames={QUADROS_EP39} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
  <Composition id="FolhaKit39" component={FolhaKit39} durationInFrames={10} fps={30} width={1920} height={1080} />
  <Composition id="CapaEscolhidos39" component={Capa39} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
  <Composition id="CapaEscolhidos39Vertical" component={Capa39} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
</>);
