// Entrada leve: só o ep. 34 (ENTRY=src/entradas/ep34.tsx node tools/stills4.mjs Levar34Mudo ...)
import { Composition, registerRoot } from "remotion";
import { Ep34, QUADROS_EP34 } from "../episodios/34-o-que-voce-leva-pro-ceu";
import { Capa34 } from "../episodios/34-o-que-voce-leva-pro-ceu/capa";
import { FolhaKit34 } from "../episodios/34-o-que-voce-leva-pro-ceu/folhaKit";
registerRoot(() => <>
  <Composition id="Levar34Mudo" component={Ep34} durationInFrames={QUADROS_EP34} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
  <Composition id="FolhaKit34" component={FolhaKit34} durationInFrames={4} fps={30} width={1920} height={1080} />
  <Composition id="CapaLevar34" component={Capa34} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
  <Composition id="CapaLevar34Vertical" component={Capa34} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
</>);
