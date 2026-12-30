// Capa do curto 20: a cena do quadro 0 recuada e centralizada pra caber inteira na grade 3:4 do perfil (y 240 a 1680).
// Uso: ENTRY=src/episodios/curto-20-oracoes/capa.tsx node tools/quadros.mjs Capa20 out/capa20_ 0 1
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Papel } from "../../stories/01-site/comum";
import { React, COR } from "./comum";
import { GX, HudGancho, Pedido, Tr } from "./cenas1";
import { CeuAberto } from "./pecas20";
const Capa20: React.FC = () => <AbsoluteFill style={{ background: COR.papel }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs /><Defs2 /></svg>
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}><g transform="translate(46 48) scale(0.95)"><Tr><CeuAberto a={0} x={GX} /><Pedido a={0} id="cp" /></Tr><g filter="url(#t2)"><HudGancho a={0} /></g></g></svg><Papel /></AbsoluteFill>;
registerRoot(() => <Composition id="Capa20" component={Capa20} durationInFrames={1} fps={30} width={1080} height={1920} />);
