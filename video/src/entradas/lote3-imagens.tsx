// ENTRY=src/entradas/lote3-imagens.tsx node tools/imagens_lote3.mjs <pasta> [escala] [I6,I7]
import { Composition, registerRoot } from "remotion";
import { ImagemI6, ImagemI7, ImagemI8 } from "../anuncios/lote3/imagens";
const L = [["ImagemI6", ImagemI6], ["ImagemI7", ImagemI7], ["ImagemI8", ImagemI8]] as const;
registerRoot(() => <>{L.flatMap(([id, c]) => ([["", 1920, "9x16"], ["Feed", 1350, "4x5"], ["Quad", 1080, "1x1"]] as const).map(([s, h, formato]) => <Composition key={id + s} id={id + s} component={c} durationInFrames={1} fps={30} width={1080} height={h} defaultProps={{ formato }} />))}</>);
