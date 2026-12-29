// Entrada leve do anúncio V5 (ENTRY=src/entradas/lote3-v5.tsx node tools/stills4.mjs AnuncioV5 ...)
import { Composition, registerRoot } from "remotion";
import { AnuncioV5, QUADROS_V5 } from "../anuncios/lote3/v5";
const f = [["", 1920, "9x16"], ["Feed", 1350, "4x5"]] as const;
registerRoot(() => <>
  {f.map(([s, h, formato]) => <Composition key={"5" + s} id={`AnuncioV5${s}`} component={AnuncioV5} durationInFrames={QUADROS_V5} fps={30} width={1080} height={h} defaultProps={{ semAudio: true, formato, guia: false }} />)}
</>);
