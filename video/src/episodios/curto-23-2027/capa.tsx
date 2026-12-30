// Capa do curto 23: a cena do quadro 0 recuada e centralizada pra caber inteira na grade 3:4 do perfil (y 240 a 1680).
// Uso: ENTRY=src/episodios/curto-23-2027/capa.tsx node tools/quadros.mjs Capa23 out/capa23_ 0 1
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Papel } from "../../stories/01-site/comum";
import { React, COR } from "./comum";
import { CenaCal, HudGancho } from "./cenas1";
import { Tr } from "./pecas23";
const Capa23: React.FC = () => <AbsoluteFill style={{ background: COR.papel }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs /><Defs2 /></svg>
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}><g transform="translate(64 66) scale(0.88)"><Tr><CenaCal a={0} id="cp" hits={false} /></Tr><g filter="url(#t2)"><HudGancho a={0} /></g></g></svg><Papel /></AbsoluteFill>;
registerRoot(() => <Composition id="Capa23" component={Capa23} durationInFrames={1} fps={30} width={1080} height={1920} />);
