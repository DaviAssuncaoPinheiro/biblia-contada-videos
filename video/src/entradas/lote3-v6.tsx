// Entrada leve do anúncio V6 (ENTRY=src/entradas/lote3-v6.tsx node tools/stills4.mjs AnuncioV6 ...)
import { Composition, registerRoot } from "remotion";
import { AnuncioV6, QUADROS_V6 } from "../anuncios/lote3/v6";
const f = [["", 1920, "9x16"], ["Feed", 1350, "4x5"]] as const;
registerRoot(() => <>
  {f.map(([s, h, formato]) => <Composition key={"6" + s} id={`AnuncioV6${s}`} component={AnuncioV6} durationInFrames={QUADROS_V6} fps={30} width={1080} height={h} defaultProps={{ semAudio: true, formato, guia: false }} />)}
</>);
