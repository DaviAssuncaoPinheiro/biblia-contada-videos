// Entrada leve: só o ep. 37 (ENTRY=src/entradas/ep37.tsx node tools/stills4.mjs Perguntas37Mudo ...)
import { Composition, registerRoot } from "remotion";
import { Ep37, QUADROS_EP37 } from "../episodios/37-perguntas-que-deus-te-faz";
import { FolhaKit37 } from "../episodios/37-perguntas-que-deus-te-faz/folhaKit";
import { Capa37 } from "../episodios/37-perguntas-que-deus-te-faz/capa";
registerRoot(() => <>
  <Composition id="Perguntas37Mudo" component={Ep37} durationInFrames={QUADROS_EP37} fps={30} width={1920} height={1080} defaultProps={{ semAudio: true }} />
  <Composition id="FolhaKit37" component={FolhaKit37} durationInFrames={10} fps={30} width={1920} height={1080} />
  <Composition id="CapaPerguntas37" component={Capa37} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ vertical: false }} />
  <Composition id="CapaPerguntas37Vertical" component={Capa37} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ vertical: true }} />
</>);
