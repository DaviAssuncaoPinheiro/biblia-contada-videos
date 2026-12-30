// Capa do curto 25: os dois monstros em cima da ovelha que ronca. Mesmo título do quadro 0; tudo dentro da grade 3:4 (y 240 a 1680).
// Uso: ENTRY=src/episodios/curto-25-orou/capa.tsx node tools/quadros.mjs Capa25 out/capa25_ 0 1
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Papel } from "../../stories/01-site/comum";
import { Placa } from "../curto-18-preferido/pecas";
import { React, COR, T, VERM } from "./comum";
import { Quarto } from "./cenas";
const Capa25: React.FC = () => <AbsoluteFill style={{ background: COR.papel }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs /><Defs2 /></svg>
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}><g filter="url(#t2)"><g transform="translate(540 1130) scale(1.02) translate(-496 -1130)"><Quarto a={T.clique - 0.42} /></g></g><g filter="url(#t2)"><Placa a={1} de={-1} ja x={540} y={440} rot={-1.6} linhas={[{ t: "POV: VOCÊ OROU", tam: 116 }, { t: "ANTES DE DORMIR", tam: 116, cor: VERM }]} /></g></svg><Papel /></AbsoluteFill>;
registerRoot(() => <Composition id="Capa25" component={Capa25} durationInFrames={1} fps={30} width={1080} height={1920} />);
