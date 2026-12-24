// Entrada leve dos anúncios do lote 2 (ENTRY=src/entradas/lote2.tsx node tools/stills4.mjs AnuncioV3Mudo ...)
import { Composition, registerRoot } from "remotion";
import { ImagemE5 } from "../anuncios/lote2/e5";
import { AnuncioV3, QUADROS_V3 } from "../anuncios/lote2/v3";
import { AnuncioV4, QUADROS_V4 } from "../anuncios/lote2/v4";
const f = [["", 1920, "9x16"], ["Feed", 1350, "4x5"]] as const;
registerRoot(() => <>
  {f.map(([s, h, formato]) => <Composition key={"3" + s} id={`AnuncioV3${s}`} component={AnuncioV3} durationInFrames={QUADROS_V3} fps={30} width={1080} height={h} defaultProps={{ semAudio: true, formato, guia: false }} />)}
  {f.map(([s, h, formato]) => <Composition key={"4" + s} id={`AnuncioV4${s}`} component={AnuncioV4} durationInFrames={QUADROS_V4} fps={30} width={1080} height={h} defaultProps={{ semAudio: true, formato, guia: false }} />)}
  {f.map(([s, h, formato]) => <Composition key={"5" + s} id={`ImagemE5${s}`} component={ImagemE5} durationInFrames={1} fps={30} width={1080} height={h} defaultProps={{ formato }} />)}
</>);
