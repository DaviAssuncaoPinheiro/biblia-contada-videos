// ENTRY=src/entradas/lote3-imagens.tsx node tools/imagens_lote3.mjs <pasta> [escala] [I6,I7]
import { Composition, registerRoot } from "remotion";
import { ImagemI6, ImagemI7, ImagemI8 } from "../anuncios/lote3/imagens";
import { LargaI6, LargaI7, LargaI8, PainelVideo } from "../anuncios/lote3/larga";
const L = [["ImagemI6", ImagemI6], ["ImagemI7", ImagemI7], ["ImagemI8", ImagemI8]] as const;
const W = [["ImagemI6Larga", LargaI6], ["ImagemI7Larga", LargaI7], ["ImagemI8Larga", LargaI8], ["PainelVideoLarga", PainelVideo]] as const;
registerRoot(() => <>{W.map(([id, c]) => <Composition key={id} id={id} component={c} durationInFrames={1} fps={30} width={1200} height={628} />)}{L.flatMap(([id, c]) => ([["", 1920, "9x16"], ["Feed", 1350, "4x5"], ["Quad", 1080, "1x1"]] as const).map(([s, h, formato]) => <Composition key={id + s} id={id + s} component={c} durationInFrames={1} fps={30} width={1080} height={h} defaultProps={{ formato }} />))}</>);
